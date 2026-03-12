package models

import (
"time"
"go.mongodb.org/mongo-driver/bson/primitive"
)

type Resume struct {
ID primitive.ObjectID `bson:"_id,omitempty" json:"id"`
UserID primitive.ObjectID `bson:"userId" json:"userId"`

Title string `json:"title"`
Template string `json:"template"`

Data interface{} `json:"data"`

CreatedAt time.Time `json:"createdAt"`
UpdatedAt time.Time `json:"updatedAt"`
}