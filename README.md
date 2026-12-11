\# InternTrack – Internship Application Tracker



\## Project Description



InternTrack is a MERN stack web application designed to help students organize and track their internship applications in one place.



Users can create an account, log in, add internship applications, and monitor their application progress through a personalized dashboard.



\## Features



\- User registration and login.

\- Password hashing using bcrypt.

\- JWT-based authentication.

\- Protected internship APIs.

\- Add and view internship applications.

\- Track application statuses:

&#x20; - Applied

&#x20; - Online Assessment (OA)

&#x20; - Interview

&#x20; - Selected

&#x20; - Rejected

\- Store company name, role, stipend, deadline, status, and notes.

\- Dashboard statistics for internship applications.

\- User-specific internship records.



\## Technologies Used



\*\*Frontend\*\*

\- React.js

\- Vite

\- React Router

\- Axios

\- CSS



\*\*Backend\*\*

\- Node.js

\- Express.js

\- MongoDB

\- Mongoose

\- JWT

\- bcryptjs



\## Application Architecture



InternTrack follows a client-server architecture.



1\. React frontend handles user interaction and displays application data.

2\. Axios communicates with the backend REST APIs.

3\. Express.js handles API requests and routes them to controllers.

4\. JWT middleware protects internship routes and identifies authenticated users.

5\. Mongoose models interact with MongoDB for data storage.



\*\*Request flow:\*\*



React UI → Axios → Express Routes → JWT Middleware → Controllers → Mongoose → MongoDB



\## Project Structure



```text

InternTrack/

├── client/

│   └── src/

│       ├── pages/

│       │   ├── Login.jsx

│       │   ├── Register.jsx

│       │   └── Dashboard.jsx

│       ├── services/

│       │   └── api.js

│       ├── App.jsx

│       ├── App.css

│       └── index.css

├── server/

│   ├── config/

│   │   └── db.js

│   ├── controllers/

│   ├── middleware/

│   ├── models/

│   ├── routes/

│   └── server.js

├── .gitignore

└── README.md

```



\## Installation and Setup



\### 1. Clone the repository



```bash

git clone https://github.com/poojitha-arch/InternTrack.git

cd InternTrack

```



\### 2. Backend setup



```bash

cd server

npm install

```



Create a `.env` file inside the server directory:



```env

PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string

JWT\_SECRET=your\_secret\_key

```



Start the backend:



```bash

npm run dev

```



\### 3. Frontend setup



Open another terminal:



```bash

cd client

npm install

npm run dev

```



Open the local URL displayed by Vite, usually:



http://localhost:5173



\## API Endpoints



\### Authentication



| Method | Endpoint | Description |

|---|---|---|

| POST | `/api/auth/register` | Register a user |

| POST | `/api/auth/login` | Login a user |



\### Internship Management



| Method | Endpoint | Description |

|---|---|---|

| POST | `/api/internships` | Add an internship |

| GET | `/api/internships` | Get user internships |

| GET | `/api/internships/stats` | Get dashboard statistics |

| GET | `/api/internships/search` | Search internships |

| PUT | `/api/internships/:id` | Update an internship |



All internship endpoints require JWT authentication.



\## Security



\- Passwords are hashed using bcryptjs.

\- JWT authentication is used for protected routes.

\- Internship records are associated with authenticated users.

\- Backend queries enforce user-specific data access.

\- Environment variables are excluded from Git using `.gitignore`.



\## Screenshots and Demonstration



\### InternTrack Dashboard



!\[InternTrack Dashboard](docs/screenshots/dashboard.png)

\### Development Activities



\*\*1. Application Architecture Review\*\*



\- Used Code0 to inspect the frontend and backend structure.

\- Reviewed authentication, API routes, database models, and request flow.

\- Independently checked the reported architecture against the project source files.

\- Outcome: Improved understanding of the complete MERN application structure.



\*\*2. Backend Security Review\*\*



\- Used Code0 to review authentication, JWT middleware, password hashing, and user-specific data access.

\- Independently reviewed the relevant middleware, controllers, and route implementations.

\- Outcome: Identified security strengths and areas for improvement, including login rate limiting and input validation.



\*\*3. Frontend Quality Review\*\*



\- Used Code0 to inspect frontend functionality and API integration.

\- Reviewed its findings against the existing React pages and Axios service.

\- Outcome: Identified missing loading states, route protection, and incomplete search and update UI functionality.



\*\*4. Project Readiness Review\*\*



\- Used Code0 to evaluate project structure, setup instructions, documentation, and testing readiness.

\- Independently reviewed the repository, Git status, and implementation.

\- Outcome: Identified documentation and manual testing tasks required before submission.



\*\*5. Responsive Frontend Styling\*\*



\- Used Code0 to improve the existing login, registration, and dashboard styling.

\- Restricted the changes to `client/src/index.css` and `client/src/App.css`.

\- Independently reviewed the CSS diff and opened the application in the browser to inspect the dashboard.

\- Outcome: Added a consistent navy-and-blue design with responsive layouts.



\## Testing and Known Limitations



The application requires manual testing of registration, login, internship creation, dashboard statistics, logout, and user-specific data access before final release.



Current known limitations:



\- Search and update APIs exist, but corresponding UI functionality is not exposed.

\- No delete functionality is currently exposed.

\- Automated test coverage has not been established.

\- Login rate limiting and further input validation can be improved.



\## Future Improvements



\- Add internship editing and deletion through the UI.

\- Add search and filtering functionality.

\- Introduce loading and improved error states.

\- Add automated backend and frontend tests.

\- Add internship deadline reminders.



\## Author



\*\*Dhonipati Poojitha\*\*



GitHub: https://github.com/poojitha-arch



\*\*Project Repository:\*\* https://github.com/poojitha-arch/InternTrack

