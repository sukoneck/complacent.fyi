package handlers

import (
	"fmt"
	"net"
	"net/http"
)

func Ip(w http.ResponseWriter, r *http.Request) {
	ip, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		http.Error(w, "could not parse remote address", http.StatusInternalServerError)
		return
	}

	fmt.Fprintln(w, ip)
}
