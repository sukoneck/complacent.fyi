package main

import (
	"complacent/modules"
	"encoding/json"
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

	moduleHandlers = map[string]func(http.ResponseWriter, *http.Request){
		"hello": modules.Hello,
		"ip":    modules.Ip,
		"time":  modules.Time,
	}

	website = map[string]map[string]interface{}{
		"landing": {
			"paths": []string{
				"hello",
				"ip",
				"rand",
				"time",
				"unravel",
			},
		},
		"unravel": {
			"mobile":  getEnvOrDefault("UNRAVEL_MOBILE", "52"),
			"browser": getEnvOrDefault("UNRAVEL_BROWSER", "68"),
			"contents": []string{
				getEnvOrDefault("UNRAVEL_1", "complacently"),
				getEnvOrDefault("UNRAVEL_2", "🫥"),
				getEnvOrDefault("UNRAVEL_3", "END"),
			},
		},
	}
)

func getEnvOrDefault(key, defaultValue string) string {
	value, exists := os.LookupEnv(key)
	if exists {
		return value
	}
	return defaultValue
}

func main() {
	var handlerFuncs []func(http.ResponseWriter, *http.Request) // for randler

	// initialize global pseudo random generator
	rand.Seed(time.Now().Unix())

	// Create handlers from map
	for route, handler := range moduleHandlers {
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

	http.HandleFunc("/config/", func(w http.ResponseWriter, r *http.Request) {
		path := strings.TrimPrefix(r.URL.Path, "/config/")
		if config, ok := website[path]; ok {
			w.Header().Set("Content-Type", "application/json")
			json.NewEncoder(w).Encode(config)
		} else {
			http.Error(w, "whoopsies", http.StatusNotFound)
		}
	})

	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		// Serve website to browsers
		if strings.Contains(r.Header.Get("User-Agent"), "Mozilla") {
			http.ServeFile(w, r, "./website"+r.URL.Path)
		} else {
			var paths []string
			for path := range moduleHandlers {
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
