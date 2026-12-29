package ws

import (
	"context"

	"github.com/gorilla/websocket"
)

// Client represents a WebSocket client
type Client struct {
	ID     string
	Conn   *websocket.Conn
	Send   chan []byte
	Hub    *Hub
	Ctx    context.Context
	Cancel context.CancelFunc
}

// send queues b for WritePump, or drops it once the client is cancelled, so a dropped client never blocks its sender.
func (c *Client) send(b []byte) {
	select {
	case c.Send <- b:
	case <-c.Ctx.Done():
	}
}
