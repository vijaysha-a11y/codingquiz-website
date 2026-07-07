# 📚 Online Quiz Application - Frontend

A modern, feature-rich React-based frontend for the Online Quiz Application with a beautiful UI and comprehensive quiz management system.

## ✨ Features

### User Features
- ✅ **User Registration & Login** - Secure account creation and authentication
- ✅ **Dashboard** - Personalized dashboard with statistics and quick actions
- ✅ **Quiz Taking** - Interactive quiz experience with progress tracking
- ✅ **Quiz List** - Browse and filter available quizzes by category and difficulty
- ✅ **Results** - Instant feedback and score display
- ✅ **Leaderboard** - Global rankings with filtering options
- ✅ **User Profile** - Edit profile, view statistics, and personal records

### Admin Features
- ✅ **Quiz Management** - Create, edit, and delete quizzes
- ✅ **Question Management** - Add questions with multiple choice options
- ✅ **Quiz Configuration** - Set difficulty, duration, and category

### UI/UX
- ✅ **Modern Design** - Beautiful gradient backgrounds and smooth animations
- ✅ **Responsive Layout** - Works on desktop, tablet, and mobile devices
- ✅ **Real-time Feedback** - Instant notifications for user actions
- ✅ **Professional Styling** - Consistent color scheme and typography

## 🛠️ Technology Stack

- **React 19** - UI framework
- **React Router v7** - Client-side routing
- **Axios** - HTTP client for API requests
- **CSS3** - Modern styling with animations and gradients
- **JavaScript ES6+** - Modern JavaScript features

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm or yarn
- Git

## 🚀 Installation & Setup

### Step 1: Install Dependencies

```bash
cd frontend
npm install
```

This will install all required packages including:
- react
- react-dom
- react-router-dom
- axios
- react-scripts

### Step 2: Configure API Endpoint

The frontend is configured to connect to the backend API at `http://localhost:8080`

If your backend runs on a different port, update the API URLs in all component files:
- `src/components/Register.js`
- `src/components/Login.js`
- `src/components/Dashboard.js`
- `src/components/QuizList.js`
- `src/components/Quiz.js`
- `src/components/Leaderboard.js`
- `src/components/Profile.js`
- `src/components/AdminPanel.js`

Change:
```javascript
// Old
axios.get("http://localhost:8080/api/...")

// To your port
axios.get("http://localhost:YOUR_PORT/api/...")
```

### Step 3: Start the Development Server

```bash
npm start
```

The application will open automatically at `http://localhost:3000`

If it doesn't open automatically, manually navigate to `http://localhost:3000` in your browser.

## 📱 Pages Overview

### 1. **Register Page** (`/register`)
- Create a new account
- Email validation
- Password strength verification
- Link to login page

### 2. **Login Page** (`/login`)
- Authenticate existing users
- Session persistence using localStorage
- Link to registration page

### 3. **Dashboard** (`/dashboard`)
- Welcome message with user statistics
- Display: Quizzes taken, average score, best score, global rank
- Quick action buttons
- Recent activity feed

### 4. **Quiz List** (`/quizzes`)
- Browse all available quizzes
- Filter by category
- Search functionality
- Display quiz metadata (questions, duration, difficulty)
- Start quiz button

### 5. **Quiz Page** (`/quiz/:quizId`)
- Interactive question display
- Multiple choice options (A, B, C, D)
- Previous/Next navigation
- Progress bar showing completion percentage
- Submit button for final submission

### 6. **Results Page** (After quiz submission)
- Display final score and percentage
- Show correct/incorrect count
- Option to return to quiz list or dashboard

### 7. **Leaderboard** (`/leaderboard`)
- Global rankings
- Filter by sort criteria:
  - Average Score
  - Recent Score
  - Best Score
  - Quiz Attempts
- Medal indicators for top 3 (🥇🥈🥉)
- Display username, scores, and attempts

### 8. **Profile Page** (`/profile`)
- View/Edit user information (email, full name, bio)
- Display user statistics
- Edit profile information
- Cannot change username

### 9. **Admin Panel** (`/admin`)
- Create new quizzes
- Add questions to quizzes
- Delete quizzes
- Manage quiz categories and difficulty levels
- View total quiz count

## 🎨 Styling Features

The application includes:
- **Gradient Background**: Purple-pink gradient for modern look
- **Responsive Cards**: Quiz, stat, and profile cards
- **Smooth Animations**: Slide-in effects and hover states
- **Color-coded Messages**: Success (green), error (red), info (blue), warning (orange)
- **Progress Indicators**: Visual progress bars for quiz completion
- **Medal Badges**: Special styling for top leaderboard positions

## 📡 API Endpoints Integration

The frontend expects the following API endpoints:

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user

### Quiz Operations
- `GET /api/quizzes` - Get all quizzes
- `GET /api/quiz/:id` - Get specific quiz with questions
- `POST /api/quiz` - Create new quiz (admin)
- `DELETE /api/quiz/:id` - Delete quiz (admin)
- `POST /api/question` - Add question to quiz (admin)
- `POST /api/submit-quiz` - Submit quiz answers

### User Data
- `GET /api/user-stats` - Get user statistics
- `GET /api/recent-quizzes` - Get user's recent quiz attempts
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

### Leaderboard
- `GET /api/leaderboard` - Get leaderboard data

## 🔐 Security Features

- **Session Persistence**: User login state stored in localStorage
- **Protected Routes**: Unauthenticated users redirected to login
- **Admin Panel**: Only accessible to authenticated users (extend with role-based access)
- **Password Handling**: Backend handles password hashing (SHA-256)

## 🧪 Testing the Application

### Test User Flow:
1. Register a new account: Username & Password
2. Login with credentials
3. View dashboard with initial stats (0 quizzes)
4. Browse available quizzes
5. Take a quiz and view results
6. Check leaderboard position
7. Edit profile information
8. (Admin) Create new quiz and add questions

### Test Data:
```
Username: testuser
Password: password123
Email: test@example.com
```

## 📦 Build for Production

Create an optimized production build:

```bash
npm run build
```

This creates a `build` folder with optimized files ready for deployment.

## 🐛 Troubleshooting

### Issue: Cannot connect to backend
**Solution**: Ensure backend is running on port 8080 or update API endpoints

### Issue: Blank page after login
**Solution**: Check browser console for errors, verify backend API responses

### Issue: Styles not loading
**Solution**: Ensure `App.css` is properly imported in `App.js`

### Issue: Routes not working
**Solution**: Verify React Router is properly installed: `npm install react-router-dom`

## 📝 Component Structure

```
frontend/src/
├── App.js                 # Main app with routing
├── App.css               # Global styles
├── components/
│   ├── Register.js       # Registration form
│   ├── Login.js          # Login form
│   ├── Dashboard.js      # User dashboard
│   ├── QuizList.js       # Browse quizzes
│   ├── Quiz.js           # Quiz taking interface
│   ├── Leaderboard.js    # Rankings
│   ├── Profile.js        # User profile
│   └── AdminPanel.js     # Admin dashboard
├── index.js              # React entry point
└── index.css             # Base styles
```

## 🚀 Deployment

### Deploy to Vercel:
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify:
```bash
npm run build
# Upload build folder to Netlify
```

### Deploy to GitHub Pages:
```bash
npm install gh-pages --save-dev
# Add to package.json: "homepage": "https://yourusername.github.io/repo-name"
# Add scripts: "deploy": "npm run build && gh-pages -d build"
npm run deploy
```

## 📞 Support & Contributions

For issues or feature requests, please contact the development team or create an issue in the repository.

## 📄 License

This project is licensed under the MIT License.

---

**Made with ❤️ for Quiz Enthusiasts**
