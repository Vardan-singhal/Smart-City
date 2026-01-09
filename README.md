# 🏙️ Locoverse – Smart City Platform (Frontend)

Locoverse is a **modern, scalable Smart City frontend platform** built to support multiple user roles with role-based dashboards, authentication, and responsive UI.  
The project focuses on **frontend architecture, UX, performance, and maintainability**, using mock APIs to simulate real backend behavior.

* * *

## 🚀 Features

### 🔐 Authentication & Authorization

-   Login & Signup with role selection
    
-   Role-based access control (RBAC)
    
-   Protected routes with 403 (Unauthorized) handling
    
-   OTP & password reset (mocked)
    
-   Secure auth state management
    

### 👥 Multi-Role Support

Supported roles:

-   **Citizen**
    
-   **Operator**
    
-   **Admin**
    
-   **Analyst**
    

Each role is redirected to its **own dashboard** after login and is restricted from accessing unauthorized routes.

* * *

### 📊 Dashboards & Pages

-   Role-specific dashboards
    
-   Settings page with:
    
    -   Notification preferences
        
    -   Theme & language selection
        
    -   Privacy controls
        
-   Help & Support page
    
-   About page
    
-   404 (Not Found) & 403 (Access Denied) pages
    

* * *

### 🎨 UI & UX

-   Fully responsive (mobile-first)
    
-   Bootstrap 5 layout system
    
-   Reusable UI components (`Input`, `Select`, `Button`)
    
-   Clean card-based layouts
    
-   Toast notifications for feedback
    

* * *

### 🧪 Mock Backend

-   Mock API client with artificial delays
    
-   Mock authentication service
    
-   Simulates:
    
    -   Login
        
    -   Signup
        
    -   OTP verification
        
    -   Password reset
        
-   Easily replaceable with real backend APIs
    

* * *

## 🛠️ Tech Stack

| Category | Technology |
| --- | --- |
| Framework | React |
| Routing | React Router |
| Forms | React Hook Form |
| State Management | Custom Auth Store |
| Styling | Bootstrap 5 + Custom CSS |
| Notifications | React Toastify |
| Icons | React Icons |
| API | Mock API Client |

* * *

## 📁 Project Structure

`src/ ├── components/ │   ├── layout/ │   │   └── MainLayout.jsx │   └── ui/ │       ├── Button.jsx │       ├── Input.jsx │       └── Select.jsx │ ├── pages/ │   ├── auth/ │   │   ├── Login.jsx │   │   ├── Signup.jsx │   │   └── ForgotPassword.jsx │   ├── dashboards/ │   ├── About.jsx │   ├── Help.jsx │   ├── Settings.jsx │   ├── Unauthorized.jsx │   └── NotFound.jsx │ ├── services/ │   ├── apiClient.js │   └── auth.service.js │ ├── app/ │   └── store.js (Auth Store) │ ├── routes/ │   └── ProtectedRoute.jsx │ └── styles/     └── global.css`

* * *

## 🔑 Authentication Flow

1.  User logs in via **Login page**
    
2.  Credentials validated via mock API
    
3.  Auth store saves **only user data**
    
4.  User redirected based on role:
    
    -   `/citizen/dashboard`
        
    -   `/operator/dashboard`
        
    -   `/admin/dashboard`
        
    -   `/analyst/dashboard`
        
5.  Route guards verify:
    
    -   User is authenticated
        
    -   User role matches allowed roles
        
6.  Unauthorized access → **403 page**
    

* * *

## 🧭 Role-Based Routing Example

`<ProtectedRoute allowedRoles={['admin']}>   <AdminDashboard /> </ProtectedRoute>`

If a user without the `admin` role accesses this route, they are redirected to `/unauthorized`.

* * *

## 🧪 Demo Credentials

Use the following credentials to test different roles:

| Role | Email | Password |
| --- | --- | --- |
| Citizen | citizen@example.com | password |
| Operator | operator@example.com | password |
| Admin | admin@example.com | password |
| Analyst | analyst@example.com | password |

* * *

## ▶️ Getting Started

### 1️⃣ Install dependencies

`npm install`

### 2️⃣ Start development server

`npm run dev`

### 3️⃣ Open in browser

`http://localhost:5173`

* * *

## 🔄 Replacing Mock APIs with Real Backend

The project is backend-agnostic.  
To integrate a real backend:

1.  Replace `apiClient` with Axios / Fetch
    
2.  Update `auth.service.js` API calls
    
3.  Keep the same response shape (`{ data: user }`)
    
4.  No UI changes required
    

* * *

## 📈 Scalability & Best Practices

-   Clean separation of concerns
    
-   Reusable UI components
    
-   Centralized auth logic
    
-   Consistent API response handling
    
-   Easy role expansion
    
-   Production-ready folder structure
    

* * *

## 🧩 Future Enhancements

-   JWT authentication
    
-   Refresh tokens
    
-   Dark mode toggle
    
-   Real-time notifications
    
-   Maps & live issue tracking
    
-   Admin analytics dashboards
    
-   Internationalization (i18n)
    

* * *

## 📄 License

This project is for **learning, demonstration, and portfolio purposes**.  
You are free to extend and customize it.

* * *

## 👨‍💻 Author

**Vardan Singhal**  
Frontend Developer | Aspiring Full-Stack Developer