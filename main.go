package main

import (
	"complacent/handlers"
	"fmt"
	"log"
	"math/rand"
	"net/http"
	"os"
	"strings"
	"time"
)

var (
	port = getEnvOrDefault("PORT", "8080")

	allHandlers = map[string]func(http.ResponseWriter, *http.Request){
		"hello": handlers.Hello,
		"ip":    handlers.Ip,
		"time":  handlers.Time,
	}
)

func getEnvOrDefault(key, defaultValue string) string {
	ret := os.Getenv(key)
	if ret == "" {
		ret = defaultValue
	}
	return ret
}

func main() {
	var handlerFuncs []func(http.ResponseWriter, *http.Request) // for randler

	// initialize global pseudo random generator
	rand.Seed(time.Now().Unix())

	// Create handlers from map
	for route, handler := range allHandlers {
		http.HandleFunc("/"+route, handler)
		handlerFuncs = append(handlerFuncs, handler) // for randler
	}

	http.HandleFunc("/rand", func(w http.ResponseWriter, r *http.Request) {
		randler := handlerFuncs[rand.Intn(len(handlerFuncs))]
		randler(w, r)
	})

	http.HandleFunc("/unravel", func(w http.ResponseWriter, r *http.Request) {
		// Serve website to browsers
		if strings.Contains(r.Header.Get("User-Agent"), "Mozilla") {
			http.ServeFile(w, r, "./website/unravel.html")
		} else {
			fmt.Fprintf(w, "https://complacent.fyi/unravel\n")
		}
	})

	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		// Serve website to browsers
		if strings.Contains(r.Header.Get("User-Agent"), "Mozilla") {
			http.ServeFile(w, r, "./website"+r.URL.Path)
		} else {
			var paths []string
			for path := range allHandlers {
				paths = append(paths, "curl complacent.fyi/"+path)
			}
			paths = append(paths, "curl complacent.fyi/rand")
			fmt.Fprintf(w, "%s\n", strings.Join(paths, "\n"))
		}
	})

	log.Printf("Starting server on port %s", port)
	err := http.ListenAndServe(":"+port, nil)
	if err != nil {
		log.Fatal(err)
	}
}
