# Mini Social Network

A simple full-stack social media-style application built with **React**, **Redux Toolkit**, **React Router**, and **Strapi** (headless CMS & backend).

Users can register, log in, create posts, like/unlike posts, delete their own posts, view profiles, and update their own profile information.

Current status: **MVP / school project prototype**

## Features

- User authentication (register / login / logout)
- JWT token stored in cookies
- Create, read, like/unlike, and delete posts
- View all posts (home feed) sorted by newest first
- Public user profile pages (`/user/:username`)
- Edit own profile (username + description)
- Protected routes with redirect to login
- Basic error handling and loading states

## Tech Stack

**Frontend**
- React 18
- Redux Toolkit (state management)
- React Router v6
- js-cookie (cookie handling)
- Fetch API (via custom wrapper)

**Backend**
- Strapi v4 (Node.js + SQLite / PostgreSQL / etc.)
- Strapi users-permissions plugin
- Custom post content-type with likes & users_likes relation

## Project Structure
mini-social-network/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── features/
│   │   └── auth/
│   │       └── authSlice.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Profile.jsx
│   │   └── UserProfile.jsx
│   ├── utils/
│   │   └── api.js
│   ├── store.js
│   └── App.jsx          (not shown – assumed to exist)
├── public/
└── package.json
text## Prerequisites

- Node.js ≥ 16
- npm / yarn / pnpm
- Strapi project running locally

## Setup & Installation

### 1. Backend (Strapi)

```bash
# Create new Strapi project (if not already done)
npx create-strapi-app@latest backend --quickstart

# or cd into existing Strapi folder
cd backend
npm run develop
Important Strapi configuration steps:

Content-Types
Post
fields: text (Text), likes (Number → integer, default 0), users_likes (Relation → many-to-many with User)
relations: user (relation to User – many-to-one)


Permissions (Settings → Users & Permissions → Roles → Public & Authenticated)
Public: find & findOne on users (needed for /user/:username – only for demo!)
Authenticated:
create, find, findOne, update, delete on posts
update & findOne on users (own user only – use controllers if stricter rules needed)


Strapi should run on:
http://localhost:1337

2. Frontend
Bash# Clone or unzip project
cd frontend

# Install dependencies
npm install
# or
yarn install

# Start development server
npm start
# or
yarn start
Frontend runs on:
http://localhost:3000
Available Routes

/                → Home feed (posts)
/login           → Login page
/register        → Register page
/profile         → Edit own profile (protected)
/user/:username  → Public profile view + user's posts (protected)

Security Notes (Important!)
This is a learning / prototype project. Several security shortcuts are present:

Public "find" permission on users collection (allows anyone to search usernames)
users_likes is a simple array of IDs (not real relation in this version)
No rate limiting, input sanitization is minimal
Token stored in httpOnly: false cookie (js-cookie default)
No password confirmation, email verification, etc.

Do NOT use this code in production without major security improvements.
Possible Improvements (Roadmap)

Proper many-to-many relation for likes (use Strapi lifecycle hooks or custom controller)
Image/file uploads for posts & avatars
Comments system
Follow/unfollow users
Notifications
Better loading & error UI (skeletons, toasts)
Dark mode
Mobile responsive design
Input validation & character limits
Move token to httpOnly cookie (requires backend proxy or different auth strategy)

License
MIT (for learning purposes)
Made with ♥ for learning React + Redux + Strapi