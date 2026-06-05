# TalentHub (Job Application System)

TalentHub is a full-stack Job Application management and tracking system designed to streamline recruitment workflows. The system features a robust, reactive, and transactional backend built using **Java 21**, **Spring Boot 4.x**, **Spring Data JPA**, and **PostgreSQL**, paired with a modern React frontend.

This document details the backend architecture, API contract, database schema, and step-by-step setup guides to help you run and develop the application.

---

## 🏗️ System Architecture

The application is structured as a decoupled client-server architecture:

```mermaid
graph TD
    Client[React Frontend - Port 3000] -->|HTTP REST Requests| Controller[Spring REST Controller - Port 8080]
    Controller -->|Injects| Service[Job Service Layer]
    Service -->|Injects| Repository[Spring Data JPA Repository]
    Repository -->|JPA/Hibernate Queries| DB[(PostgreSQL Database)]
```

---

## 🛠️ Backend Tech Stack

- **Core Platform:** Java 21 (JDK 21)
- **Framework:** Spring Boot 4.0.6 (Spring Web MVC, Spring Data JPA)
- **Database:** PostgreSQL (v12+)
- **ORM / Persistence:** Hibernate 6.x (JPA Provider)
- **Build & Dependency Tool:** Apache Maven
- **Boilerplate Reduction:** Project Lombok

---

## 📂 Project Structure & Design Patterns

The backend follows clean, layered architecture principles to enforce separation of concerns:

```
JobAppBackend/
├── src/main/java/org/shivang/jobapp/
│   ├── JobAppApplication.java    # Application entry point
│   ├── JobController.java        # REST Controller exposing endpoints
│   ├── model/
│   │   └── JobPost.java          # JPA Entity representing a Job Post
│   ├── repo/
│   │   └── JobRepo.java          # JPA Repository for database access
│   └── service/
│       └── JobService.java       # Business logic layer
└── src/main/resources/
    └── application.properties    # Backend config (DB credentials, hibernate settings)
```

---

## 🛢️ Database Schema & Configuration

### Entity Mapping (`JobPost`)

The database model is mapped directly to a PostgreSQL table using JPA annotations:

| Java Field | Database Column | SQL Datatype | Constraints / Details |
| :--- | :--- | :--- | :--- |
| `postId` | `post_id` | `INTEGER` | Primary Key (`@Id`) |
| `postProfile` | `post_profile` | `VARCHAR` | Job title or designation |
| `postDesc` | `post_desc` | `VARCHAR` | Detailed job description |
| `reqExperience` | `req_experience`| `INTEGER` | Required years of experience |
| `postTechStack` | `post_tech_stack`| `ARRAY` / `BYTEA` | List of required technologies (mapped as collection) |

### Database Configuration (`application.properties`)

The database connection is set up in `JobAppBackend/src/main/resources/application.properties`:

```properties
spring.application.name=JobApp

# Database Connection
spring.datasource.url=jdbc:postgresql://localhost:5432/postgres
spring.datasource.username=postgres
spring.datasource.password=your_password
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA & Hibernate Settings
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

> [!NOTE]
> By default, `spring.jpa.hibernate.ddl-auto` is set to `update` to automatically create and align the schema structure with the model annotations on startup.

---

## 🔌 API Endpoints Reference

All REST endpoints are exposed relative to the base URL `http://localhost:8080/`.

| HTTP Method | Endpoint | Request Body | Response Type | Description |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/jobPosts` | *None* | `List<JobPost>` | Retrieves all job posts currently in the database. |
| **GET** | `/jobPost/{postId}` | *None* | `JobPost` | Retrieves a single job post by its unique ID. Returns an empty object if not found. |
| **POST** | `/jobPost` | `JobPost` JSON | `JobPost` | Creates a new job post. Returns the saved entity details. |
| **PUT** | `/jobPost` | `JobPost` JSON | `JobPost` | Updates an existing job post matching the `postId`. Returns updated entity. |
| **DELETE** | `/jobPost/{jobId}` | *None* | `String` (`"Deleted"`) | Deletes the job post with the specified ID. |
| **GET** | `/jobPosts/keyword/{keyword}` | *None* | `List<JobPost>` | Performs a fuzzy search on the job profile or description matching the keyword. |
| **GET** | `/load` | *None* | `String` (`"success"`) | Seed endpoint to populate the PostgreSQL database with initial mock job data. |

### Sample Payloads

#### Create/Update Job Post (`POST` or `PUT` to `/jobPost`)
```json
{
  "postId": 6,
  "postProfile": "Backend Engineer",
  "postDesc": "Looking for a Spring Boot expert to design scalable microservices and APIs.",
  "reqExperience": 4,
  "postTechStack": ["Java", "Spring Boot", "PostgreSQL", "Docker", "REST API"]
}
```

#### Search Job Posts (`GET` to `/jobPosts/keyword/Java`)
```json
[
  {
    "postId": 1,
    "postProfile": "Software Engineer",
    "postDesc": "Exciting opportunity for a skilled software engineer.",
    "reqExperience": 3,
    "postTechStack": ["Java", "Spring", "SQL", "API"]
  }
]
```

---

## 🚀 Setup & Execution Guide

### Prerequisites
Make sure you have the following installed on your machine:
- **Java Development Kit (JDK) 21**
- **Apache Maven** (or use the provided `./mvnw` wrapper)
- **PostgreSQL** (running locally on port 5432)

---

### Step 1: Database Setup
1. Open your PostgreSQL console or client (e.g., pgAdmin, DBeaver, psql).
2. Ensure you have a database matching the datasource URL. The default configuration uses the default `postgres` database:
   ```sql
   CREATE DATABASE postgres;
   ```
3. Update `JobAppBackend/src/main/resources/application.properties` with your PostgreSQL username and password if different from the default.

---

### Step 2: Running the Spring Boot Backend
Navigate to the backend directory and compile/start the application:

```bash
cd JobAppBackend

# Clean, package and run the application
./mvnw clean spring-boot:run
```

The server will start on port **8080**. You can test the health of the connection by seeding the database:
```bash
curl http://localhost:8080/load
```
If configured correctly, you should receive a `success` response, and the mock data will populate your PostgreSQL database.

---

### Step 3: Running the React Frontend (Optional / Client-side)
In a new terminal window, navigate to the frontend directory:

```bash
cd JobAppFrontend

# Install dependencies
npm install

# Run the frontend application
npm start
```
The client will start on port **3000** and will automatically establish CORS-compliant communication with the backend APIs.

---

## 🧪 Search Mechanism

The search feature is powered by Spring Data JPA query derivation. In `JobRepo.java`:
```java
List<JobPost> findByPostProfileContainingOrPostDescContaining(String postProfile, String postDesc);
```
When a keyword is provided, the service layer queries the database with matching substrings:
* `postProfile` contains `keyword` **OR**
* `postDesc` contains `keyword`

This ensures instant, database-indexed search functionality without complex setups.