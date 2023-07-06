package handlers

import (
	"fmt"
	"net/http"
)

func Handler1(w http.ResponseWriter, r *http.Request) {
	fmt.Fprintln(w, "Hello from Handler1")
}

func Handler2(w http.ResponseWriter, r *http.Request) {
	fmt.Fprintln(w, "Hello from Handler2")
}
