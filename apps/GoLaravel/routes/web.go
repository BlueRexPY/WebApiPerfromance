package routes

import (
	"net/http"

	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/hello"
	"app/handlers/orders"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", hello.Show)
	route.Get("/orders", orders.Index)
	route.Get("/sse/hello", hello.Stream)
	route.Get("/sse/orders", orders.Stream)

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
