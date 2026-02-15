# 📚 Library System API

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![dotenv](https://img.shields.io/badge/dotenv-ECD53F?style=for-the-badge&logo=dotenv&logoColor=black)

Demonstrates relationships using ObjectId and populate.

------------------------------------------------------------------------

## 🚀 Features

-   Author & Book relationship
-   Populate author details inside book

------------------------------------------------------------------------

## 📌 API Flow

1️⃣ Create Author\
2️⃣ Create Book using Author ID\
3️⃣ Get Books with populated author

Example Response:

``` json
{
  "success": true,
  "data": [
    {
      "title": "Harry Potter",
      "author": {
        "_id": "...",
        "name": "J.K. Rowling"
      }
    }
  ]
}
```
