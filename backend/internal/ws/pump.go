package ws

import (
	"encoding/json"
	"log/slog"

	"github.com/gorilla/websocket"
)

// ReadPump pumps messages from the ws connection to the hub
func (s *Service) ReadPump(c *Client) {
	defer func() {
		c.Cancel()
		c.Hub.Unregister <- c
		_ = c.Conn.Close() // WritePump may have closed it already
	}()

	c.Conn.SetReadLimit(512 * 1024) // 512KB max message size

	for {
		_, message, err := c.Conn.ReadMessage()
		if err != nil {
			if websocket.IsUnexpectedCloseError(err,
				websocket.CloseGoingAway,
				websocket.CloseAbnormalClosure) {
				s.log.Error("WebSocket error", slog.String("error", err.Error()))
			}
			break
		}

		// Validate JSON schema
		err = s.validator.validate(message)
		if err != nil {
			wsErr := &WSError{Code: WSBadJSON, Message: err.Error(), Details: "JSON does not comply with Message schema"}
			s.sendError(c, wsErr)
			continue
		}

		// Unmarshal message
		msg := Message{}
		if err := json.Unmarshal(message, &msg); err != nil {
			wsErr := &WSError{Code: WSBadJSON, Message: err.Error(), Details: "Could not unmarshal message"}
			s.sendError(c, wsErr)
			continue
		}

		s.log.Debug("Received message", slog.Any("msg", msg))

		// Route
		switch msg.Type {
		// Only the server sends these; a till's broadcast would reach every till without being saved.
		case MsgTypeBroadcast, MsgTypePong, MsgTypeQueryResult, MsgTypeQueryResultList, MsgTypeMutationResult, MsgTypeError:
			s.sendError(c, &WSError{Code: WSInvalidOperation, Message: "Message type " + msg.Type.String() + " is sent only by the server"})

		case MsgTypePing:
			b, wsErr := s.processPing(msg)
			if wsErr != nil {
				s.sendError(c, wsErr)
				continue
			}
			c.send(b)

		case MsgTypeQuery:
			b, wsErr := s.processQuery(c.Ctx, msg)
			if wsErr != nil {
				s.sendError(c, wsErr)
				continue
			}
			c.send(b)

		case MsgTypeMutation:
			mutation, wsErr := unmarshalInterface[Mutation](msg.Payload)
			if wsErr != nil {
				s.sendError(c, wsErr)
				continue
			}

			response, id, wsErr := s.processMutation(c.Ctx, mutation)
			if wsErr != nil {
				s.sendError(c, wsErr)
				continue
			}
			c.send(response)

			message, wsErr = s.prepareBroadcast(c.Ctx, mutation, id)
			if wsErr != nil {
				s.sendError(c, wsErr)
				continue
			}

			if message != nil {
				c.Hub.Broadcast <- message
			}

		default:
			s.log.Warn("Unknown message type", slog.String("msg_type", msg.Type.String()))
		}
	}
}

// WritePump pumps messages from the hub to the ws connection
func (s *Service) WritePump(c *Client) {
	defer func() { _ = c.Conn.Close() }() // ReadPump may have closed it already

	// Write errors are not handled yet: a broken connection ends ReadPump, which cancels the client.
	for {
		select {
		case msg := <-c.Send:
			_ = c.Conn.WriteMessage(websocket.TextMessage, msg)
		case <-c.Ctx.Done():
			_ = c.Conn.WriteMessage(websocket.CloseMessage, websocket.FormatCloseMessage(websocket.CloseNormalClosure, ""))
			return
		}
	}
}
