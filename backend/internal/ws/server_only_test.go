package ws

import (
	"encoding/json"
	"log/slog"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/av-huette/avh-booking-system/internal/models"
	"github.com/av-huette/avh-booking-system/internal/repo"
	"github.com/gorilla/websocket"
	"github.com/jackc/pgx/v5/pgtype"
	"github.com/stretchr/testify/require"
)

// A till may not send the message types that only the server sends; a broadcast from a till must not reach the other tills.
func TestServerOnlyMessagesFromATillAreRejected(t *testing.T) {
	product := models.CreateProduct("Beer", 1, 1, 1, 500, 1, 1)
	product.ID, product.CreatedAt = 1, pgtype.Timestamp{Time: time.Date(2026, 1, 2, 3, 4, 5, 0, time.UTC), Valid: true}
	row, err := json.Marshal(product)
	require.NoError(t, err)

	tests := []struct {
		name    string
		message Message
	}{
		{name: "broadcast", message: Message{Type: MsgTypeBroadcast, Payload: QueryResult{Table: repo.TableProduct, Data: row}}},
		{name: "pong", message: Message{Type: MsgTypePong, Payload: PingPong{Timestamp: time.Now()}}},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			srv := httptest.NewServer(NewHandler(Stores{}, slog.New(slog.DiscardHandler)))
			defer srv.Close()
			url := "ws" + strings.TrimPrefix(srv.URL, "http")

			sender := dialTestServer(t, url)
			other := dialTestServer(t, url)
			require.Equal(t, MsgTypeRegister, readMessage(t, sender).Type, "the other till must be registered before the sender sends")
			b, err := json.Marshal(tt.message)
			require.NoError(t, err)
			require.NoError(t, newMessageValidator().validate(b), "the test message must pass the schema, or the server rejects it for that")

			require.NoError(t, sender.WriteMessage(websocket.TextMessage, b))

			require.Equal(t, MsgTypeError, readMessage(t, sender).Type)
			_ = other.SetReadDeadline(time.Now().Add(300 * time.Millisecond))
			_, got, err := other.ReadMessage()
			require.Error(t, err, "the other till received %s", got)
		})
	}
}

func dialTestServer(t *testing.T, url string) *websocket.Conn {
	t.Helper()
	conn, resp, err := websocket.DefaultDialer.Dial(url, nil)
	require.NoError(t, err)
	_ = resp.Body.Close()
	t.Cleanup(func() { _ = conn.Close() })
	return conn
}

// readMessage returns the next message of conn.
func readMessage(t *testing.T, conn *websocket.Conn) Message {
	t.Helper()
	_ = conn.SetReadDeadline(time.Now().Add(2 * time.Second))
	_, b, err := conn.ReadMessage()
	require.NoError(t, err)
	var msg Message
	require.NoError(t, json.Unmarshal(b, &msg))
	return msg
}
