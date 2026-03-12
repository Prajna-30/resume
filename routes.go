package routes

import (
"resume-backend/controllers"

"github.com/gorilla/mux"
)

func RegisterRoutes(router *mux.Router) {

router.HandleFunc("/auth/register", controllers.Register).Methods("POST")
router.HandleFunc("/auth/login", controllers.Login).Methods("POST")

router.HandleFunc("/resume", controllers.CreateResume).Methods("POST")
router.HandleFunc("/resume", controllers.GetResumes).Methods("GET")
router.HandleFunc("/resume/{id}", controllers.UpdateResume).Methods("PUT")
router.HandleFunc("/resume/{id}", controllers.DeleteResume).Methods("DELETE")

}