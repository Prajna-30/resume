package main

import (
"log"
"net/http"
"os"

"resume-backend/database"
"resume-backend/routes"

"github.com/gorilla/handlers"
"github.com/gorilla/mux"
"github.com/joho/godotenv"
)

func main() {

godotenv.Load()

database.ConnectDB()

router := mux.NewRouter()

routes.RegisterRoutes(router)

port := os.Getenv("PORT")

cors := handlers.CORS(
handlers.AllowedOrigins([]string{"*"}),
handlers.AllowedMethods([]string{"GET","POST","PUT","DELETE"}),
handlers.AllowedHeaders([]string{"Content-Type","Authorization"}),
)

log.Println("Server running on port", port)

http.ListenAndServe(":"+port, cors(router))
}