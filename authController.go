package controllers

import (
"context"
"encoding/json"
"net/http"

"resume-backend/database"
"resume-backend/models"
"resume-backend/utils"

"go.mongodb.org/mongo-driver/bson"
)

func Register(w http.ResponseWriter, r *http.Request) {

var user models.User

err := json.NewDecoder(r.Body).Decode(&user)

if err != nil {
http.Error(w, "Invalid data", 400)
return
}

hashed, _ := utils.HashPassword(user.Password)
user.Password = hashed

collection := database.DB.Collection("users")

_, err = collection.InsertOne(context.TODO(), user)

if err != nil {
http.Error(w, "User already exists", 500)
return
}

json.NewEncoder(w).Encode(map[string]string{
"message": "Signup successful",
})
}

func Login(w http.ResponseWriter, r *http.Request) {

	var user models.User
	err := json.NewDecoder(r.Body).Decode(&user)

	if err != nil {
		http.Error(w, "Invalid request", http.StatusBadRequest)
		return
	}

	collection := database.DB.Collection("users")

	var dbUser models.User

	err = collection.FindOne(context.TODO(), bson.M{"email": user.Email}).Decode(&dbUser)

	if err != nil {
		http.Error(w, "User not found", http.StatusNotFound)
		return
	}

	// compare password
	err = utils.CheckPassword(dbUser.Password, user.Password)

	if err != nil {
		http.Error(w, "Invalid password", http.StatusUnauthorized)
		return
	}

	token, err := utils.GenerateToken(dbUser.ID.Hex())

	if err != nil {
		http.Error(w, "Token error", http.StatusInternalServerError)
		return
	}

	json.NewEncoder(w).Encode(map[string]string{
		"token": token,
	})
}