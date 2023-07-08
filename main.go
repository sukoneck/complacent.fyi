package main

import (
	"complacent/handlers"
	"log"
	"net/http"
	"os"
)

func main() {
	// Serve static files for website
	fs := http.FileServer(http.Dir("./website"))
	http.Handle("/", fs)

	// API Handlers
	http.HandleFunc("/hello", handlers.Hello)
	http.HandleFunc("/time", handlers.Time)
	http.HandleFunc("/ip", handlers.Ip)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Starting server at http://localhost:%s", port)

	err := http.ListenAndServe(":"+port, nil)
	if err != nil {
		log.Fatal(err)
	}
}
