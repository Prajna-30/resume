package utils

import "golang.org/x/crypto/bcrypt"

func HashPassword(password string) (string, error) {

hashed, err := bcrypt.GenerateFromPassword([]byte(password), 14)

return string(hashed), err
}

func CheckPassword(hashed string, password string) error {

return bcrypt.CompareHashAndPassword([]byte(hashed), []byte(password))
}