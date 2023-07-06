package main

import (
	"complacent/handlers"
	"log"
	"net/http"
)

func main() {
	// Serve static files for website
	fs := http.FileServer(http.Dir("./website"))
	http.Handle("/", fs)

	// API Handlers
	http.HandleFunc("/hello", handlers.Hello)
	http.HandleFunc("/time", handlers.Time)

	log.Printf("Starting server at http://localhost:8080")
	err := http.ListenAndServe(":8080", nil)
	if err != nil {
		log.Fatal(err)
	}
}
