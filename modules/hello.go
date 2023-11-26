package modules

import (
	"fmt"
	"net/http"
	"strings"
)

var (
	contents = `
		<!DOCTYPE html><html>
            <head><style>body {
                    background-color: black;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                    font-size: 69px;
                } </style></head>
            <body>👋</body>
        </html>`
)

func Hello(w http.ResponseWriter, r *http.Request) {
	if strings.Contains(r.Header.Get("User-Agent"), "Mozilla") {
		w.Write([]byte(contents))
	} else {
		fmt.Fprintln(w, "👋")
	}
}
