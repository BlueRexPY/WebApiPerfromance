package bootstrap

import (
	laravel "go.laravel.com"
	"go.laravel.com/db"
	"go.laravel.com/db/postgres"

	"app/routes"
)

func Options() laravel.Options {
	return laravel.Options{
		Routes: laravel.Routes{
			Bare:   routes.Web,
			Health: "/up",
		},
		Drivers: []db.Driver{postgres.Driver},
	}
}
