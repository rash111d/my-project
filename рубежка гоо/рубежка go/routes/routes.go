package routes

import (
	"go-rubezh/handlers"
	"go-rubezh/middleware"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(r *gin.Engine) {
	r.Use(middleware.Logger())

	r.GET("/ping", handlers.Ping)
	r.GET("/users", handlers.GetUsers)
}