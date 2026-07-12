# Blog REST API with CRUD Operations

## Project Overview

This project is a Blog REST API built using Node.js and Express.js. It follows RESTful API principles and allows users to perform CRUD (Create, Read, Update, Delete) operations on blog posts. The project uses an in-memory array to store blog data and returns JSON responses with appropriate HTTP status codes.

---

## Features

- Create a new blog post
- Get all blog posts
- Get a single blog post by ID
- Update an existing blog post
- Delete a blog post
- Input validation using middleware
- Proper error handling
- RESTful API design
- JSON responses

---

## Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API
- JSON

---

## Project Structure

```
blog-rest-api/
│
├── controllers/
│      postController.js
│
├── routes/
│      posts.js
│
├── middleware/
│      validatePost.js
│
├── data/
│      posts.js
│
├── server.js
├── package.json
└── README.md
