\# InternTrack – Internship Application Tracker



InternTrack is a MERN stack web application that helps students manage and track their internship applications in one place.



Users can register, log in, add internship applications, and monitor their application progress through a dashboard.



\## Features



\- User registration and login

\- Secure password hashing using bcrypt

\- JWT-based authentication

\- Protected internship APIs

\- Add internship applications

\- Track application status:

&#x20; - Applied

&#x20; - Online Assessment (OA)

&#x20; - Interview

&#x20; - Selected

&#x20; - Rejected

\- Store company, role, stipend, deadline, interview date, and notes

\- Dashboard with application statistics

\- User-specific internship data

\- MongoDB database integration



\## Tech Stack



\*\*Frontend\*\*

\- React.js

\- Vite

\- Axios

\- React Router

\- CSS



\*\*Backend\*\*

\- Node.js

\- Express.js

\- MongoDB

\- Mongoose

\- JSON Web Token (JWT)

\- bcryptjs



\## Project Structure



```text

InternStack/

│

├── client/

│   ├── public/

│   └── src/

│       ├── pages/

│       │   ├── Register.jsx

│       │   ├── Login.jsx

│       │   └── Dashboard.jsx

│       ├── services/

│       │   └── api.js

│       ├── App.jsx

│       └── main.jsx

│

├── server/

│   ├── config/

│   │   └── db.js

│   ├── controllers/

│   ├── middleware/

│   ├── models/

│   ├── routes/

│   ├── server.js

│   └── package.json

│

├── .gitignore

└── README.md

```



\## Installation and Setup



\### 1. Clone the repository



```bash

git clone YOUR\_GITHUB\_REPOSITORY\_URL

cd InternStack

```



\### 2. Backend Setup



```bash

cd server

npm install

```



Create a `.env` file inside the `server` folder:



```env

PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string

JWT\_SECRET=your\_secret\_key

```



Start the backend:



```bash

npm run dev

```



The backend runs at:



`http://localhost:5000`



\### 3. Frontend Setup



Open another terminal:



```bash

cd client

npm install

npm run dev

```



Open the Vite URL shown in your terminal, usually:



`http://localhost:5173`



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

| GET | `/api/internships` | Get user's internships |

| GET | `/api/internships/stats` | Get dashboard statistics |

| GET | `/api/internships/search` | Search internships |

| PUT | `/api/internships/:id` | Update an internship |



Internship endpoints require JWT authentication.



\## Security



\- Passwords are hashed before storage.

\- JWT authentication protects internship routes.

\- Users can access only their own internship records.

\- Environment variables are excluded from Git using `.gitignore`.



\## Database



MongoDB Atlas is used to store user accounts and internship application records.



\## Future Improvements



\- Edit and delete internship applications through the UI

\- Advanced search and filtering

\- Interview reminders

\- Application deadline notifications



\## Author



Developed as a MERN Stack Software Developer Internship Assessment Project.

