package main

import (
	"complacent/handlers"
	"log"
	"math/rand"
	"net/http"
	"os"
	"time"
)

var (
	port = getEnvOrDefault("PORT", "8080")
)

type HandlerFunc func(http.ResponseWriter, *http.Request)

func getEnvOrDefault(key, defaultValue string) string {
	ret := os.Getenv(key)
	if ret == "" {
		ret = defaultValue
	}
	return ret
}

func main() {
	fs := http.FileServer(http.Dir("./website"))
	http.Handle("/", fs)

	// initialize global pseudo random generator
	rand.Seed(time.Now().Unix())

	// API Handlers map
	handlerMap := map[string]HandlerFunc{
		"/hello": handlers.Hello,
		"/time":  handlers.Time,
		"/ip":    handlers.Ip,
	}

	var handlerNames []string // for Random

	// Create handlers from map
	for route, handler := range handlerMap {
		http.HandleFunc(route, handler)
		handlerNames = append(handlerNames, route) // for Random
	}

	// Random handler
	http.HandleFunc("/rand", func(w http.ResponseWriter, r *http.Request) {
		randler := handlerNames[rand.Intn(len(handlerNames))]
		handlerMap[randler](w, r)
	})

	log.Printf("Starting server on port %s", port)
	err := http.ListenAndServe(":"+port, nil)
	if err != nil {
		log.Fatal(err)
	}
}
