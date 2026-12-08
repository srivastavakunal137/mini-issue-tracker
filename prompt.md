AI TOOL - GEMINI

prompts  used

I want to Build a full-stack Mini Issue Tracker Application that allows users to register, log in and manage their own issues.

i want to use one of the following tech stack:
- MERN Stack: MongoDB, Express.js, React.js and Node.js.
- Next.js Stack: Next.js (App Router), MongoDB and Mongoose.
Use JWT for authentication.

i want the following functional requirements
A. User Authentication
- Users should be able to register with name, email and password.
- Passwords must be securely hashed before storing them.
- Users should be able to log in and log out.
- Use JWT to authenticate users.
- Protect application routes and APIs against unauthorized access.
B. Issue Management
Logged-in users should be able to:
- Create a new issue with:
  - Title
  - Description
  - Priority: Low, Medium or High
  - Status: Open, In Progress or Resolved
- View all their issues.
- Update issue details, priority and status.
- Delete an issue after confirmation.
C. Search and Filtering
- Search issues by title.
- Filter issues by status.
- Filter issues by priority.
D. Authorization
- Users should only be able to view, update and delete issues created by them.
- One user must not be able to access or modify another user's issues.


Write API integration tests for the Express auth and issue routes verifying JWT protection and 403 ownership enforcement.


ok give me code for frontend file by file

now give the code for backend file by file


does it fullfill following requirements 
1. Technology Stack
Choose one of the following:
- MERN Stack: MongoDB, Express.js, React.js and Node.js.
- Next.js Stack: Next.js (App Router), MongoDB and Mongoose.
Use JWT for authentication.
2. Functional Requirements
A. User Authentication
- Users should be able to register with name, email and password.
- Passwords must be securely hashed before storing them.
- Users should be able to log in and log out.
- Use JWT to authenticate users.
- Protect application routes and APIs against unauthorized access.
B. Issue Management
Logged-in users should be able to:
- Create a new issue with:
  - Title
  - Description
  - Priority: Low, Medium or High
  - Status: Open, In Progress or Resolved
- View all their issues.
- Update issue details, priority and status.
- Delete an issue after confirmation.
C. Search and Filtering
- Search issues by title.
- Filter issues by status.
- Filter issues by priority.
D. Authorization
- Users should only be able to view, update and delete issues created by them.
- One user must not be able to access or modify another user's issues.
3. Technical Expectations
- Maintain a proper project structure.
- Write readable and understandable code.
- Implement input validation and error handling.
- Use appropriate authentication middleware.
- Store data persistently in MongoDB.
- Use HTTP-only cookies for JWT storage where applicable.



Update the MERN backend and React frontend code to store the JWT in an HTTP-only cookie with cookie-parser, CORS credentials, and a logout endpoint.



give me updated filles


now i want to run it

i don't know anything so tell me step by step

what to install in backend


<img width="960" height="1020" alt="image" src="https://github.com/user-attachments/assets/6c45600b-9896-42e1-a691-19e44a6755fc" />



<img width="960" height="1020" alt="image" src="https://github.com/user-attachments/assets/4a59be4f-3393-4768-a661-df1ff83585ac" />


<img width="960" height="1020" alt="image" src="https://github.com/user-attachments/assets/b2ec6949-65d6-4d1e-a45c-2868b1a84eb9" />



<img width="960" height="1020" alt="image" src="https://github.com/user-attachments/assets/7ad1ccee-87af-456c-9c50-f71519477e68" />



give the exact file


give code for backend/config/db.js




