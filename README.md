# 🏨 StayEase – Hotel Booking Portal

**Your Comfort. Your Journey. Our Commitment.**

StayEase is a full-stack hotel booking web application designed to simplify hotel discovery, room availability checking, and online booking management through a responsive and user-friendly interface.

## 🚀 Features

- **User Authentication:** User registration and login with validation.
- **Hotel Listings:** Browse available hotels and explore hotel details.
- **Room Availability:** Check room availability for selected dates.
- **Hotel Booking:** Book rooms with guest and date information.
- **Booking Confirmation:** Generate booking references and confirmation details.
- **Booking Management:** View booking history and cancel reservations.
- **User Dashboard:** Manage personal booking information.
- **Protected Routes:** Restrict dashboard access to authenticated users.
- **Responsive UI:** Interface designed for desktop and mobile devices.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | Angular, TypeScript, HTML, CSS |
| Backend | Java, Spring Boot |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| API | REST APIs |
| Build Tool | Maven |
| Testing | Spring Boot Tests, Playwright |

## 🏗️ Project Structure

```text
StayEase-Hotel-Booking-Portal/
│
├── backend/
│   ├── src/main/java/
│   ├── src/main/resources/
│   └── pom.xml
│
├── frontend/
│   ├── src/app/
│   │   ├── guards/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── angular.json
│
└── .gitignore
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kajalpa302005/StayEase-Hotel-Booking-Portal.git

cd StayEase-Hotel-Booking-Portal
```

### 2. Database Configuration

- Install and start MySQL.
- Create a database named `stayease_db`.
- Configure database credentials using environment variables.

Set the `DB_PASSWORD` environment variable before starting the backend.

### 3. Run Backend

```bash
cd backend
```

Windows:

```powershell
$env:DB_PASSWORD="your_mysql_password"
.\mvnw.cmd spring-boot:run
```

Backend URL:

`http://localhost:8080`

### 4. Run Frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

Frontend URL:

`http://localhost:4200`

## 🔗 Backend REST APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/login` | User login |
| GET | `/api/hotels` | Get all hotels |
| GET | `/api/hotels/{id}` | Get hotel details |
| POST | `/api/hotels` | Create hotel |
| POST | `/api/bookings` | Create booking |
| GET | `/api/bookings/user/{userId}` | View user bookings |
| PATCH | `/api/bookings/{id}/cancel` | Cancel booking |

## 💳 Payment Information

The current application supports simulated payment/booking payment status workflows. A real payment gateway integration is not included.

## 🔮 Future Enhancements

- Integration with real payment gateways.
- Advanced hotel search and filtering.
- Email and booking notifications.
- Hotel reviews and ratings.
- Admin dashboard and analytics.
- Deployment to cloud infrastructure.

## 👩‍💻 Developer

**Kajal Pandey**

Full Stack Developer | Java | Spring Boot | Angular | MySQL

GitHub: https://github.com/kajalpa302005

---

⭐ If you find this project interesting, consider giving the repository a star!

**StayEase – Making Every Stay Easier.**
