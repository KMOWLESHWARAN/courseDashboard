# Course Management Dashboard

A React-based Course Dashboard application that allows users to browse courses, view details, enroll, and manage enrolled courses.

## Features Implemented

### Core Features
- ✅ User authentication (name-based login)
- ✅ Course browsing with search and filtering
- ✅ Course details view with syllabus
- ✅ Course enrollment functionality
- ✅ Enrolled courses tracking
- ✅ User profile with enrollment statistics
- ✅ Protected routes requiring authentication

### Bonus Features
- ✅ Course search (filter by title or instructor)
- ✅ Instructor filter dropdown
- ✅ Enrolled badge on enrolled courses
- ✅ Loading skeleton using shadcn/ui
- ✅ Toast notifications after enrollment
- ✅ Protected routes (redirect to login if not authenticated)

## Tech Stack

- **React** 19.2.4 - Frontend framework
- **React Router DOM** 7.13.1 - Navigation and routing
- **Context API** - Global state management
- **TailwindCSS** 4.2.1 - Styling
- **shadcn/ui** - UI components with Radix UI primitives
- **Vite** 7.3.1 - Build tool
- **json-server** 1.0.0-beta.13 - Mock backend API
- **Axios** 1.13.6 - HTTP client
- **Sonner** - Toast notifications
- **Lucide React** - Icons

## Installation Steps

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### 1. Clone the repository
```bash
git clone <repository-url>
cd courseDashboard
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

### 4. Start the mock API server (in a separate terminal)
```bash
npx json-server --watch db.json --port 4000
```

The application will be available at `http://localhost:5173` (or the port shown in terminal)
The API will be available at `http://localhost:4000`

## API Setup

The project uses `json-server` to create a mock REST API.

### API Endpoints
- `GET /courses` - Get all courses
- `GET /courses/:id` - Get course by ID

### Database Structure
The `db.json` file contains the course data with the following structure:
```json
{
  "courses": [
    {
      "id": 1,
      "title": "React Fundamentals",
      "instructor": "John Doe",
      "duration": "6 hours",
      "level": "Beginner",
      "description": "Learn the core concepts of React...",
      "syllabus": ["Introduction to React", "JSX", "Components", ...]
    }
  ]
}
```

## Application Routes

- `/login` - Login page (public)
- `/dashboard` - Dashboard layout (protected)
  - `/dashboard/courses` - Browse all courses
  - `/dashboard/courses/:id` - View course details
  - `/dashboard/enrolled` - View enrolled courses
  - `/dashboard/profile` - User profile and statistics

## Project Structure

```
courseDashboard/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── CourseCard.jsx  # Course card component
│   │   ├── Navbar.jsx      # Navigation bar
│   │   └── SearchBar.jsx   # Search input component
│   ├── pages/              # Route-level page components
│   │   ├── Login.jsx       # Login page
│   │   ├── Courses.jsx     # Course listing page
│   │   ├── CourseDetail.jsx # Course details page
│   │   ├── Enrolled.jsx    # Enrolled courses page
│   │   └── Profile.jsx     # User profile page
│   ├── context/            # React Context providers
│   │   ├── AuthContext.jsx # Authentication context
│   │   └── CourseContext.jsx # Course management context
│   ├── layouts/            # Layout wrapper components
│   │   └── DashboardLayout.jsx # Dashboard layout
│   ├── services/           # API service layer
│   │   └── api.js          # Axios API configuration
│   ├── lib/                # Utility functions
│   │   └── utils.js        # Helper utilities
│   ├── App.jsx             # Main app with routing
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles
├── db.json                 # Mock API database
├── package.json            # Dependencies
└── vite.config.js          # Vite configuration
```

## Context Structure

### AuthContext
Manages user authentication state:
- `user` - Current logged-in user
- `login(name)` - Login with name
- `logout()` - Logout user

### CourseContext
Manages course data and enrollment:
- `courses` - All available courses
- `enrolledCourses` - User's enrolled courses
- `enrollCourse(courseId)` - Enroll in a course
- `isEnrolled(courseId)` - Check if enrolled
- `loading` - Loading state

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint

# Start mock API server
npx json-server --watch db.json --port 4000
```

## UI Components Used

- **Button** - Action buttons
- **Card** - Content containers
- **Input** - Form inputs
- **Badge** - Status indicators
- **Skeleton** - Loading placeholders
- **Toast** (Sonner) - Notifications

## Key Features Explained

### Authentication
- Simple name-based authentication
- User data stored in AuthContext
- Protected routes redirect to login if not authenticated

### Course Management
- Browse all courses with search and filter
- View detailed course information
- Enroll in courses with one click
- Track enrolled courses

### Search & Filter
- Search by course title or instructor name
- Filter by instructor using dropdown
- Real-time filtering

### User Profile
- Display user name
- Show enrollment statistics
- List all enrolled courses

## Development Notes

- Path alias `@` is configured to point to `./src`
- Uses ES Modules (`"type": "module"`)
- Tailwind CSS with custom configuration
- shadcn/ui components with Radix UI primitives

## Future Enhancements

- Add course progress tracking
- Implement course ratings and reviews
- Add user authentication with backend
- Include course completion certificates
- Add course categories and tags
- Implement course recommendations

## License

MIT

## Author

[Your Name]
