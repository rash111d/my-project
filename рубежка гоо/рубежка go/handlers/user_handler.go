package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func Ping(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{
		"message": "server is working",
	})
}

func GetUsers(c *gin.Context) {
	users := []map[string]interface{}{
		{"id": 1, "name": "Ayan", "email": "ayan@mail.com"},
		{"id": 2, "name": "Madiyar", "email": "madiyar@mail.com"},
		{"id": 3, "name": "Dana", "email": "dana@mail.com"},
	}

	c.JSON(http.StatusOK, users)
}