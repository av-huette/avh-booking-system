package ws

import (
	"context"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/gorilla/websocket"
	"github.com/stretchr/testify/require"
)

// When the hub drops a client whose send buffer is full, the client's ReadPump may be waiting to send to it.
// That send must end without a panic, which would stop the whole server.
func TestDroppingAFullClientDoesNotCrashItsSender(t *testing.T) {
	hub := NewService(Stores{}, slog.New(slog.DiscardHandler)).Hub()
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	client := &Client{ID: "slow", Conn: serverConn(t), Send: make(chan []byte, 1), Hub: hub, Ctx: ctx, Cancel: cancel}
	hub.Register <- client
	client.Send <- []byte("fills the buffer")

	sent := make(chan struct{})
	go func() {
		client.send([]byte("an answer ReadPump wants to send")) // blocks: the buffer is full
		close(sent)
	}()
	hub.Broadcast <- []byte("a broadcast that finds the buffer full")

	select {
	case <-sent:
	case <-time.After(2 * time.Second):
		t.Fatal("the blocked send didn't end after the client was dropped")
	}
	require.Error(t, client.Ctx.Err(), "the dropped client must be cancelled")
}

// serverConn returns the server side of a WebSocket connection to a test server.
func serverConn(t *testing.T) *websocket.Conn {
	t.Helper()
	type upgraded struct {
		conn *websocket.Conn
		err  error
	}
	conns := make(chan upgraded, 1)
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		conn, err := upgrader.Upgrade(w, r, nil)
		conns <- upgraded{conn, err} // checked in the test's goroutine, where require may stop the test
	}))
	t.Cleanup(srv.Close)
	client, resp, err := websocket.DefaultDialer.Dial("ws"+strings.TrimPrefix(srv.URL, "http"), nil)
	require.NoError(t, err)
	_ = resp.Body.Close()
	t.Cleanup(func() { _ = client.Close() })
	server := <-conns
	require.NoError(t, server.err)
	return server.conn
}
