# FilmForum Frontend ![forthebadge](https://forthebadge.com/images/badges/made-with-next-13.svg)

A **film forum website** where users can discover movies, write blogs, share reviews, and connect with a movie-loving community.
This repository contains the frontend (React/Next.js) of the project. The backend is private, but you can see the functionality via screenshots.

## 🚀 Features
### 🏠 Homepage
- Carousel of currently in theatres 🎥
- Trending movies section
- Recommended movies for logged-in users
- Top blogs showcase

### ✍️ Blogs

- Browse blog list
- Create & edit blogs
- View detailed blog
- Upvote / downvote blogs & comments
- Save blogs to profile
- Comment on blogs
- View leaderboard of top 10 blogs
- Browse blogs by tag

### 🎞️ Movies

- View detailed movie info: poster, title, genres, runtime, release date, overview, trailer, cast, director, related movies
- See average rating & number of reviews
- Rate and review movies
- Add/remove from watchlist
- View actor/director pages (with filmography)
- Browse movies by genre
- Leaderboard of top 10 movies

### 👤 Users

- Register, login, logout
- View profiles (blogs, comments, reviews)
- Edit profile (avatar, name, email, bio)
- Change password

### 📺 Watchlists

- Manage multiple watchlists
- View individual watchlist
- Create, delete, rename watchlists
- Remove movies or toggle watched/unwatched status

### 🔍 Search

- Search across blogs, movies, and people

### 🛠️ Admin & Moderator

- Moderator: approve/reject user reviews

- Admin:
    - Manage users (change role, ban/unban, delete)
    - Manage movies (add/edit info)
    - View statistics for blogs and movies
    - Perform all moderator actions

## 📸 Screenshots:
### **Homepage**

![Homepage](/images/Homepage.png)

### **Movie Page**

![Movie](/images/MoviePage.png)

### **Actor Page**

![Actor](/images/ActorPage.png)

### **Watchlist**

![Watchlist](/images/Watchlist.png)

### **Blog**

![Admin](/images/BlogPost.png)

### **Profile**

![Profile](/images/ViewProfile.png)

### **Admin Dashboard**

![Admin](/images/AdminDashboard.png)

## 🛠️ Tech Stack

- **Next.js / React** – frontend framework
- **TypeScript** – type safety
- **Tailwind CSS** – styling
- **Fetch API** – API calls
- **SWR** – data fetching & caching
- **React Hook Form** – forms & validation

## 📂 Project Structure

```bash
frontend/
├── public/           # Static assets
├── src/
│   ├── app/          # Next.JS Pages
│   │   ├── api/      # API Route
│   ├── components/   # Reusable UI components
│   ├── hooks/        # Custom React hooks
│   ├── styles/       # Styles
│   └── utils/        # Helper functions
└── package.json      # Dependencies
```

## 💻 Run Locally
Make sure to have the latest version of [Node.js](https://nodejs.org/en) installed
1. Clone the repo
```bash
git clone https://github.com/Dreckiez/FilmForum-Frontend.git
cd FilmForum-Frontend/frontend
```
2. Install dependencies
```bash
npm install
```
3. Change the `apiRoutes.ts` file
```TypeScript
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'; // Change this to whatever the backend url is
```
4. Start the development server
```bash
npm run dev
```
5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🧑‍💻 My Role

I was responsible for building the entire frontend of the project:
- Converted static HTML/CSS layouts into dynamic, fully functional React/Next.js pages
- Integrated with backend APIs (authentication, movies, blogs, users, etc.)
- Added client-side validation, error handling, and loading states
- Designed state management & API interaction
- Worked closely with backend developers to define API contracts

## 📂 Repository

Since this repo contains only the frontend, backend code is private.

- **Frontend repo (this one):** [link to GitHub]
- **Backend (private):** handled by team, not publicly available

## 📢 Acknowledgements

This was a team project completed as part of my coursework.
Special thanks to my teammates for backend & design collaboration.
