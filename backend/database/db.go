package database

import (
	"database/sql"
	"log"
	"os"

	_ "modernc.org/sqlite"
)

var DB *sql.DB

// Initialize database connection
func InitDB() error {
	var err error
	DB, err = sql.Open("sqlite", "./jobs.db")
	if err != nil {
		return err
	}

	// Test connection
	if err = DB.Ping(); err != nil {
		return err
	}

	// Create tables
	if err = createTables(); err != nil {
		return err
	}

	log.Println("Database connected successfully!")
	return nil
}

// Create tables from schema
func createTables() error {
	schema, err := os.ReadFile("database/schema.sql")
	if err != nil {
		return err
	}

	_, err = DB.Exec(string(schema))
	return err
}

// Close database connection
func CloseDB() error {
	return DB.Close()
}