package models

// OrderItem is a product in an order, with its quantity.
// ProductPrice captures the product price at the time the order was placed.
type OrderItem struct {
	OrderID      int `json:"orderId" db:"order_id"`
	ProductID    int `json:"productId" db:"product"`
	Quantity     int `json:"quantity" db:"quantity"`
	ProductPrice int `json:"productPrice" db:"product_price"`
}

// CreateOrderItem creates a new OrderItem.
func CreateOrderItem(orderID, productID, quantity, productPrice int) OrderItem {
	return OrderItem{
		OrderID:      orderID,
		ProductID:    productID,
		Quantity:     quantity,
		ProductPrice: productPrice,
	}
}
