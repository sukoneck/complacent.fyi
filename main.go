package main

import (
	"complacent/handlers" // Replace with your actual module path
	"log"
	"net/http"
)

func main() {
	// Serve static files for website
	fs := http.FileServer(http.Dir("./website"))
	http.Handle("/", fs)

	// API Handlers
	http.HandleFunc("/1", handlers.Handler1)
	http.HandleFunc("/2", handlers.Handler2)
	http.HandleFunc("/time", handlers.Time)

	log.Printf("Starting server at http://localhost:8080")
	err := http.ListenAndServe(":8080", nil)
	if err != nil {
		log.Fatal(err)
	}
}
