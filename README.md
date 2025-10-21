# E-monitoring System for Social Problems

A full-stack web application designed to empower citizens to report social issues in their communities. This platform provides a streamlined process for reporting problems, which are then managed and tracked by an administrative body.

![Home page]<img width="1898" height="971" alt="Screenshot 2025-10-21 115106" src="https://github.com/user-attachments/assets/40489724-2b62-4224-80fb-2370eb3b6b4e" />



## 🚀 Features

This application has two distinct user roles with different capabilities: **User** and **Admin**.

### User Features
* **Authentication**: Secure user registration and login functionality.
* **Report an Issue**: A dedicated form to report social problems with fields for:
    * Name/Title of the issue
    * Detailed Description
    * Category (e.g., Housing, Education, Healthcare)
    * Location (Address)
    * Severity Level (e.g., Low, Medium, High)
    * Image Upload for visual evidence.
 

![Submitting Issue]<img width="1896" height="972" alt="Screenshot 2025-10-21 115143" src="https://github.com/user-attachments/assets/80d357d4-2da6-4fe4-9c73-56a206db8ca7" />



* **View Issues**: A personal dashboard where a user can view the status and details of **only the issues they have reported**.

![Viewing Issue]<img width="1901" height="791" alt="Screenshot 2025-10-21 120051" src="https://github.com/user-attachments/assets/10469482-6d84-4ae9-99e1-e74a9f8c4e42" />



* **Personalized Dashboard**: Displays a statistical count of the user's reported issues, categorized by their current status (Submitted, Opened, In-Progress, Resolved).
* **Logout**: Securely end the user session.


![Dashboard]<img width="1910" height="966" alt="Screenshot 2025-10-21 115126" src="https://github.com/user-attachments/assets/4943f5b3-8e79-4386-90bf-32458fad0290" />


### Admin Features
* **Admin Authentication**: Separate login for administrators.
* **View All Issues**: Access to a comprehensive list of **all issues reported by every user** on the platform.
* **Update Issue Status**: Admins have the exclusive ability to review and update the status of any reported issue. The available statuses are:
    * Submitted
    * Opened
    * In-Progress
    * Resolved
* **Aggregated Dashboard**: The admin dashboard shows the total count of all issues on the platform, categorized by status, providing a high-level overview of the system.
* **Restricted Access**: Admins cannot report new issues; their role is purely for management and oversight.

---

## 🛠️ Tech Stack

* **Frontend**: `React.js`
* **Backend**: `Python` with `Django` and `Django REST Framework`
* **Database**: `SQLite3` (Default) / `PostgreSQL` (or your chosen database)

---

## ⚙️ Getting Started

Follow these instructions to set up the project on your local machine for development and testing purposes.

### Prerequisites

* Git
* Python 3.8+
* Node.js and npm

### Installation

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/e-monitoring-system.git](https://github.com/your-username/e-monitoring-system.git)
    cd e-monitoring-system
    ```

2.  **Backend Setup (Django):**
    ```bash
    # Navigate to the backend directory
    cd backend

    # Create and activate a virtual environment
    python -m venv venv
    source venv/bin/activate  # On Windows, use `venv\Scripts\activate`

    # Install dependencies
    pip install -r requirements.txt

    # Apply database migrations
    python manage.py migrate

    # Create a superuser (for admin access)
    python manage.py createsuperuser

    # Start the backend server
    python manage.py runserver
    ```
    The Django server will be running at `http://127.0.0.1:8000`.

3.  **Frontend Setup (React):**
    ```bash
    # Open a new terminal and navigate to the frontend directory
    cd frontend

    # Install dependencies
    npm install

    # Start the React development server
    npm start
    ```
    The React app will be running at `http://localhost:3000`.

---

## 📝 How to Use

1.  **Register as a new user** on the registration page.
2.  **Log in** with your credentials.
3.  Navigate to the **"Report Issue"** page to fill out the form and submit a social problem.
4.  Go to **"View Issue"** to track the status of your submitted reports.
5.  To manage issues, log out and log back in using the **admin credentials** you created.
6.  The admin can view all submitted issues and update their status accordingly. The changes will be reflected in the respective user's "View Issue" page.

---
