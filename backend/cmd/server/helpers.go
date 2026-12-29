package main

import (
	"net/http"
	"os"
	"path/filepath"
)

// serveSPA serves static files from FrontendPath for known assets, and falls
// back to index.html for everything else so Vue Router can handle the route.
func (app *application) serveSPA(w http.ResponseWriter, r *http.Request) {
	path := filepath.Join(app.conf.FrontendPath, filepath.Clean("/"+r.URL.Path))
	if _, err := os.Stat(path); os.IsNotExist(err) {
		http.ServeFile(w, r, filepath.Join(app.conf.FrontendPath, "index.html"))
		return
	}
	http.ServeFile(w, r, path)
}
