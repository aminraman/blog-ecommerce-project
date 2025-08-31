// backend/main.go
package main

import (
	"log"
	"os"

	"github.com/gofiber/fiber/v2"
	"github.com/joho/godotenv"

	"github.com/blog-ecommerce-project/backend/database"
	"github.com/blog-ecommerce-project/backend/models"
	"github.com/blog-ecommerce-project/backend/routes"
)

func main() {
	// load env
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found; relying on environment variables")
	}

	// connect DB
	database.Connect()

	// automigrate
	if err := database.DB.AutoMigrate(&models.User{}, &models.Product{}, &models.Post{}, &models.Order{}); err != nil {
		log.Fatalf("AutoMigrate error: %v", err)
	}

	app := fiber.New()

	// register routes
	routes.Setup(app)

	port := os.Getenv("BACKEND_PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Backend listening on :%s", port)
	log.Fatal(app.Listen(":" + port))
}
