# Job Board

A job board web app where users can post vacancies, apply for them and track application statuses. Admins moderate job posts and view users.

## Features

- Registration and login
- User profile with personal info, education, skills, experience and projects
- Job list with filters and detailed job pages
- Creating, editing and deleting job posts
- Applying for jobs and tracking application status
- Reviewing, approving and rejecting candidates
- Notifications about new applications and status changes
- Admin pages for jobs and users

## Tech Stack

- React, TypeScript
- Redux Toolkit
- React Router
- Firebase Firestore
- Ant Design

## Getting Started

```bash
git clone https://github.com/KovtoniukDiana/job-board-react-ts-redux-firebase.git
cd job-board-react-ts-redux-firebase
npm install
npm start
```

The app runs at `http://localhost:3000`.

## Firebase Setup

1. Create a Firebase project and enable Firestore.
2. Replace the config in `src/firebaseConfig.ts` with your own.
3. To make a user an admin, set `isAdmin: true` in their document in the `users` collection.

## Scripts

- `npm start` runs the development server
- `npm run build` creates a production build
