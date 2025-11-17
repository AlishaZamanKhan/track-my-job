package main

import (
	"log"
	"net/http"
	"os"
	"track-my-job/database"
	"track-my-job/handlers"

	"github.com/gorilla/mux"
	"github.com/joho/godotenv"
	"github.com/rs/cors"
)

func main() {
	// Load environment variables
	if err := godotenv.Load(); err != nil {
		log.Println("Warning: .env file not found, using system environment variables")
	}

	// Initialize database
	if err := database.InitDB(); err != nil {
		log.Fatal("Failed to initialize database:", err)
	}
	defer database.CloseDB()

	// Create router
	router := mux.NewRouter()

	// API routes
	api := router.PathPrefix("/api").Subrouter()

	// Job endpoints
	api.HandleFunc("/jobs", handlers.GetJobs).Methods("GET")
	api.HandleFunc("/jobs", handlers.CreateJob).Methods("POST")
	api.HandleFunc("/jobs/{id}", handlers.GetJobByID).Methods("GET")
	api.HandleFunc("/jobs/{id}", handlers.UpdateJob).Methods("PUT")
	api.HandleFunc("/jobs/{id}", handlers.DeleteJob).Methods("DELETE")

	// AI endpoints
	api.HandleFunc("/ai/resume-bullets", handlers.GenerateResumeBullets).Methods("POST")
	api.HandleFunc("/ai/cover-letter", handlers.GenerateCoverLetter).Methods("POST")
	api.HandleFunc("/ai/interview-prep", handlers.GenerateInterviewQuestions).Methods("POST")

	// Health check endpoint
	api.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
		w.Write([]byte(`{"status":"healthy"}`))
	}).Methods("GET")

	// CORS configuration
	c := cors.New(cors.Options{
		AllowedOrigins:   []string{"http://localhost:5173", "http://localhost:3000"}, // Vite and CRA default ports
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Content-Type", "Authorization"},
		AllowCredentials: true,
	})

	// Wrap router with CORS
	handler := c.Handler(router)

	// Get port from environment or use default
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	// Start server
	log.Printf("🚀 Server starting on http://localhost:%s", port)
	log.Printf("📊 API endpoints available at http://localhost:%s/api", port)
	log.Fatal(http.ListenAndServe(":"+port, handler))
}