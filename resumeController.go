package controllers

import (
"context"
"encoding/json"
"net/http"
"time"

"resume-backend/database"
"resume-backend/models"

"github.com/gorilla/mux"
"go.mongodb.org/mongo-driver/bson"
"go.mongodb.org/mongo-driver/bson/primitive"
)

func CreateResume(w http.ResponseWriter, r *http.Request) {

var resume models.Resume

json.NewDecoder(r.Body).Decode(&resume)

resume.CreatedAt = time.Now()
resume.UpdatedAt = time.Now()

collection := database.DB.Collection("resumes")

result, _ := collection.InsertOne(context.TODO(), resume)

json.NewEncoder(w).Encode(result)
}

func GetResumes(w http.ResponseWriter, r *http.Request) {

collection := database.DB.Collection("resumes")

cursor, _ := collection.Find(context.TODO(), bson.M{})

var resumes []models.Resume

cursor.All(context.TODO(), &resumes)

json.NewEncoder(w).Encode(resumes)
}

func UpdateResume(w http.ResponseWriter, r *http.Request) {

params := mux.Vars(r)

id, _ := primitive.ObjectIDFromHex(params["id"])

var resume models.Resume

json.NewDecoder(r.Body).Decode(&resume)

collection := database.DB.Collection("resumes")

collection.UpdateOne(
context.TODO(),
bson.M{"_id": id},
bson.M{
"$set": bson.M{
"title": resume.Title,
"template": resume.Template,
"data": resume.Data,
"updatedAt": time.Now(),
},
},
)

json.NewEncoder(w).Encode(map[string]string{
"message": "Resume updated",
})
}

func DeleteResume(w http.ResponseWriter, r *http.Request) {

params := mux.Vars(r)

id, _ := primitive.ObjectIDFromHex(params["id"])

collection := database.DB.Collection("resumes")

collection.DeleteOne(context.TODO(), bson.M{"_id": id})

json.NewEncoder(w).Encode(map[string]string{
"message": "Resume deleted",
})
}