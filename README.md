# Student Management System

A Full Stack Student Management System built using Java, Spring Boot, MySQL, HTML, CSS and JavaScript.

This project provides an admin dashboard to manage student records efficiently with CRUD operations and a responsive user interface.

## 🚀 Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Java 17
- Spring Boot
- Spring Data JPA
- REST API
- Maven

### Database
- MySQL

### Tools
- Visual Studio Code
- Git
- GitHub

## ✨ Features

- Admin Dashboard
- Add New Students
- View Student Records
- Edit Student Details
- Delete Student Records
- Search Students
- Duplicate Roll Number Validation
- Email Validation
- Department-wise Student Statistics
- Recent Students Overview
- My Profile Section
- Dark Mode
- Responsive Design

## 📁 Project Structure

```text
Student-Management-System/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   ├── pom.xml
│   └── mvnw.cmd
│
├── index.html
├── style.css
├── script.js
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/gnans-6/Student-Management-System.git
```

### 2. Create MySQL Database

Open MySQL and execute:

```sql
CREATE DATABASE student_management_db;
```

### 3. Configure Database

Open:

`backend/src/main/resources/application.properties`

Configure your database username and password.

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_management_db
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}
```

Set your MySQL password in the environment variable `DB_PASSWORD`.

### 4. Run the Backend

Open the terminal inside the backend folder.

For Windows PowerShell:

```powershell
$env:DB_PASSWORD="your_mysql_password"
.\mvnw.cmd spring-boot:run
```

Backend API:

`http://localhost:8080/api/students`

### 5. Run the Frontend

Open the project folder in VS Code.

Run `index.html` using the Live Server extension.

The application will connect to the Spring Boot backend.

## 🔗 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Get all students |
| POST | /api/students | Add a student |
| GET | /api/students/{id} | Get student by ID |
| PUT | /api/students/{id} | Update student |
| DELETE | /api/students/{id} | Delete student |

## 🎯 Project Objective

The main objective of this project is to develop a full-stack web application that simplifies student record management while demonstrating practical knowledge of Java, Spring Boot, REST APIs, MySQL and frontend development.

## 👩‍💻 Developer

Developed as a Full Stack Development Project.

**GitHub:** https://github.com/gnans-6

---

⭐ If you find this project useful, feel free to explore the repository!