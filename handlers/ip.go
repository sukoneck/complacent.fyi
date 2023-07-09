package handlers

import (
	"fmt"
	"net"
	"net/http"
)

func Ip(w http.ResponseWriter, r *http.Request) {
	ip := r.Header.Get("X-Forwarded-For")

	if len(ip) == 0 {
		remote, _, err := net.SplitHostPort(r.RemoteAddr)
		if err != nil {
			http.Error(w, "whoopsies", http.StatusInternalServerError)
			return
		} else {
			ip = remote
		}
	}

	if ip == "::1" || ip == "127.0.0.1" {
		ip = "full pot of coffee"
	}

	fmt.Fprintln(w, ip)
}
