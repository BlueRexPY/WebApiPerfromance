package orders

import (
	"time"

	"go.laravel.com/db"
	"go.laravel.com/web"
)

const query = "SELECT id, customer_id, total_cents, status, created_at FROM orders LIMIT ? OFFSET ?"

type Order struct {
	ID         int64     `json:"id"`
	CustomerID int64     `json:"customer_id"`
	TotalCents int64     `json:"total_cents"`
	Status     string    `json:"status"`
	CreatedAt  time.Time `json:"created_at"`
}

func Index(r *web.Request) *web.Response {
	orders, err := find(r)
	if err != nil {
		return web.Fail(err)
	}

	return web.JSON(orders)
}

func Stream(r *web.Request) *web.Response {
	return web.StreamEvents(func(send func(web.Event) error) error {
		orders, err := find(r)
		if err != nil {
			return err
		}
		for _, order := range orders {
			if err := send(web.Event{Data: order}); err != nil {
				return err
			}
		}

		return nil
	})
}

func find(r *web.Request) ([]Order, error) {
	return db.Select[Order](r, query, 100, 1000)
}
