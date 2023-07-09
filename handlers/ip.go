package handlers

import (
	"fmt"
	"net"
	"net/http"
	"strings"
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
	} else {
		ips := strings.Split(ip, ",")
		ip = strings.TrimSpace(ips[0])
	}

	if ip == "::1" || ip == "127.0.0.1" {
		if strings.Contains(r.Header.Get("User-Agent"), "Mozilla") {
			ip = "full pot of coffee"
		} else {
			ip = "full pot of \033[0;33mcoffee"
		}
	}

	fmt.Fprintln(w, ip)
}
