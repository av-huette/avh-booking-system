package repo

import (
	"context"

	"github.com/av-huette/avh-booking-system/internal/models"
	"github.com/jackc/pgx/v5"
)

// OrderItemStore provides database operations for OrderItem entities.
type OrderItemStore struct {
	DB DBTx
}

// Get retrieves order items based on the provided query specification.
func (m *OrderItemStore) Get(ctx context.Context, query *Query) ([]models.OrderItem, error) {
	stmt, args, err := buildSelectSQL(query)
	if err != nil {
		return nil, err
	}
	rows, err := m.DB.Query(ctx, stmt, args...)
	if err != nil {
		return nil, err
	}

	items, err := pgx.CollectRows(rows, pgx.RowToStructByName[models.OrderItem])
	if err != nil {
		return nil, err
	}

	return items, nil
}

// Insert adds a new item to an order.
func (m *OrderItemStore) Insert(ctx context.Context, item models.OrderItem) error {
	query := `
        INSERT INTO order_item (order_id, product, quantity, product_price)
        VALUES ($1, $2, $3, $4)`
	_, err := m.DB.Exec(ctx, query, item.OrderID, item.ProductID, item.Quantity, item.ProductPrice)
	return err
}

// Delete removes an item from an order by order ID and product ID.
func (m *OrderItemStore) Delete(ctx context.Context, orderID, productID int) error {
	query := `
        DELETE FROM order_item
        WHERE order_id = $1 AND product = $2`
	_, err := m.DB.Exec(ctx, query, orderID, productID)
	return err
}
