
# Todo Management Application

A Todo Management REST API built using Spring Boot, Spring Data JPA, Hibernate, MySQL, and React.js.

The application allows users to create, view, update, complete, and delete todo tasks.

## Features

- Create a new todo
- Retrieve all todos
- Retrieve a todo by ID
- Update todo details
- Mark a todo as Done or Undone
- Delete a todo
- Validate request data
- Handle API exceptions
- Automatically track creation and modification timestamps
- React frontend integration

## Tech Stack

### Backend
- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- MySQL
- ModelMapper
- Jakarta Bean Validation
- Maven

### Frontend
- React.js
- JavaScript
- HTML and CSS
- Fetch API
- Vite

## Project Structure

```text
ToDoProjet/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/ToDoProjet/
│   │   │       ├── controller/
│   │   │       │   └── TodoController.java
│   │   │       ├── dto/
│   │   │       │   └── TodoDto.java
│   │   │       ├── entity/
│   │   │       │   └── Todo.java
│   │   │       ├── repository/
│   │   │       │   └── TodoRepository.java
│   │   │       ├── service/
│   │   │       │   └── TodoService.java
│   │   │       └── ToDoProjetApplication.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
├── todo-frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── todoService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
├── .gitignore
├── pom.xml
└── README.md
```

## Prerequisites

Install the following software:

- Java version compatible with your Spring Boot project
- Maven
- MySQL Server
- Node.js and npm
- Git

## Backend Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd ToDoProjet
```

### 2. Create the database

Open MySQL and execute:

```sql
CREATE DATABASE todo_db;
```

### 3. Configure database credentials

Open:

`src/main/resources/application.properties`

Configure your MySQL username and password using the `DB_USERNAME` and `DB_PASSWORD` environment variables.

### 4. Run the Spring Boot application

Using Maven:

```bash
mvn spring-boot:run
```

Or run `ToDoProjetApplication.java` from your IDE.

The backend will start at:

http://localhost:8080

## Frontend Setup

Open a terminal in the project root and execute:

```bash
cd todo-frontend
npm install
npm run dev
```

Open the local URL printed by Vite, typically:

http://localhost:5173

Ensure the backend is running before using the frontend.

## REST API Endpoints

Base URL: `http://localhost:8080/api/todos`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/todos` | Create a todo |
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/{id}` | Get todo by ID |
| PUT | `/api/todos/{id}` | Update todo details or status |
| DELETE | `/api/todos/{id}` | Delete a todo |

If the optional status endpoints are implemented in the controller:

| Method | Endpoint | Description |
|---|---|---|
| PATCH | `/api/todos/{id}/done` | Mark todo as Done |
| PATCH | `/api/todos/{id}/undone` | Mark todo as Undone |

## Sample Request

### Create Todo

POST `/api/todos`

```json
{
  "title": "Learn Spring Boot",
  "description": "Practice REST API development",
  "isDone": false
}
```

### Sample Response

```json
{
  "id": 1,
  "title": "Learn Spring Boot",
  "description": "Practice REST API development",
  "isDone": false
}
```

The response may also include `createdAt` and `updatedAt` if those fields are included in your DTO.

### Update Todo Status

PUT `/api/todos/1`

```json
{
  "title": "Learn Spring Boot",
  "description": "Practice REST API development",
  "isDone": true
}
```

### Delete Todo

DELETE `/api/todos/1`

A successful delete returns `204 No Content`.

## Validation

The API validates incoming todo data. For example:

- Title is required.
- Title must contain between 3 and 50 characters.
- Description is required.
- Description must not exceed 100 characters.

The exact rules depend on the validation annotations in `TodoDto`.

## Error Handling

The application uses a global exception handler to return appropriate HTTP responses for errors, including:

- `400 Bad Request` for invalid request data
- `404 Not Found` when a todo does not exist
- `500 Internal Server Error` for unexpected server errors

## Git Ignore

The `.gitignore` file excludes generated build files, IDE settings, logs, frontend dependencies, and local environment files.

Never commit real database passwords or other secrets to a public repository.

## Future Improvements

- User authentication and authorization
- Pagination and sorting
- Search todos by title
- Filter completed and pending todos
- Unit and integration tests
- Docker deployment

## Author

Developed as a Divanshu Gaur