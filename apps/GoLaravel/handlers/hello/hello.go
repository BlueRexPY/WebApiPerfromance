package hello

import (
	"go.laravel.com/web"
)

type Response struct {
	Message string `json:"message"`
}

func Show(*web.Request) *web.Response {
	return web.JSON(Response{Message: "Hello, World!"})
}

func Stream(*web.Request) *web.Response {
	return web.StreamEvents(func(send func(web.Event) error) error {
		return send(web.Event{Data: Response{Message: "Hello, World!"}})
	})
}
