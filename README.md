# TalentHub (Job Application System)

TalentHub is a full-stack Job Application management and tracking system designed to streamline recruitment workflows. The system features a robust, reactive, and transactional backend built using **Java 21**, **Spring Boot 4.x**, **Spring Data JPA**, **Spring Security**, and **PostgreSQL**, paired with a modern React frontend.


---

## 🏗️ System Architecture

The application is structured as a decoupled client-server architecture secured by stateless JSON Web Tokens (JWT):


---

## 🛠️ Backend Tech Stack

- **Core Platform:** Java 21 (JDK 21)
- **Framework:** Spring Boot 4.0.6 (Spring Web MVC, Spring Data JPA, Spring AOP)
- **Security & Authorization:** Spring Security, JWT (JSON Web Token), BCrypt Password Hashing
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
│   ├── aop/
│   │   └── LoggingAspect.java    # Spring AOP aspect for logging & monitoring
│   ├── config/
│   │   ├── JwtFilter.java        # Custom filter to parse and validate JWT tokens
│   │   └── SecurityConfig.java    # Configures stateless filter chain, authentication provider, and CORS
│   ├── controller/
│   │   ├── JobController.java    # REST Controller for Job Post actions
│   │   └── UserController.java   # REST Controller for Register and Login actions
│   ├── model/
│   │   ├── JobPost.java          # JPA Entity representing a Job Post
│   │   ├── User.java             # JPA Entity representing a Recruiter/User
│   │   └── UserPrincipal.java    # Custom UserDetails implementation for security
│   ├── repo/
│   │   ├── JobRepo.java          # JPA Repository for Job Posts database access
│   │   └── UserRepo.java         # JPA Repository for Users database access
│   └── service/
│       ├── JobService.java       # Job posts business logic
│       ├── JwtService.java       # Service to create, parse, and validate JWT tokens
│       ├── MyUserDetailsService.java # Service to load user details from database
│       └── UserService.java      # Service to save new user details with password hashing
└── src/main/resources/
    └── application.properties    # Backend configuration (database credentials, hibernate settings)
```

---

## 🔐 Spring Security & JWT Architecture

Access to protected endpoints is regulated via Spring Security using stateless JWT verification:


---

## 🧩 Aspect-Oriented Programming (Spring AOP)

To maintain clean cross-cutting concerns, the project implements Spring AOP for centralized logging and performance auditing:

- **Method Tracking:** Automatically logs entry (with arguments) and successful exit (with results) for all methods in the presentation (`JobController`, `UserController`) and service (`JobService`) layers.
- **Exception Auditing:** Intercepts and logs any execution exceptions thrown across the layer boundaries.
- **Performance Profiling:** Uses `@Around` advice to audit execution time (in milliseconds) for all database transactions in the service layer, writing results to the system log output.

---

## 🛢️ Database Schema & Configuration

### Entity Mapping (`JobPost` & `User`)

#### JobPost Entity
| Java Field | Database Column | SQL Datatype | Constraints / Details |
| :--- | :--- | :--- | :--- |
| `postId` | `post_id` | `INTEGER` | Primary Key (`@Id`) |
| `postProfile` | `post_profile` | `VARCHAR` | Job title or designation |
| `postDesc` | `post_desc` | `VARCHAR` | Detailed job description |
| `reqExperience` | `req_experience`| `INTEGER` | Required years of experience |
| `postTechStack` | `post_tech_stack`| `ARRAY` / `BYTEA` | List of required technologies (mapped as collection) |

#### User Entity
| Java Field | Database Column | SQL Datatype | Constraints / Details |
| :--- | :--- | :--- | :--- |
| `id` | `id` | `INTEGER` | Primary Key, Auto-Increment |
| `username` | `username` | `VARCHAR` | Unique Username |
| `password` | `password` | `VARCHAR` | Hashed BCrypt password |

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

---

### Step 3: Running the React Frontend
In a new terminal window, navigate to the frontend directory:

```bash
cd JobAppFrontend

# Install dependencies
npm install

# Run the frontend application
npm start
```
The client will start on port **3000** and will automatically establish CORS-compliant communication with the backend APIs.