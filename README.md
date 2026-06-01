# PlacementPrep AI

PlacementPrep AI is a frontend-only React + Vite web application for 4th year CSE students preparing for campus placements. It brings daily preparation planning, company-wise guidance, repeated questions, certifications, mock scheduling, and progress tracking into one student-friendly dashboard.

## Project Description

The app is designed as a practical placement preparation platform for service-based and consulting company drives. Students can generate a daily study plan, explore company requirements, revise repeated questions, track useful certifications, schedule mock tests, and monitor preparation progress.

All user data is stored in the browser using `localStorage`, so the app works without a backend for the first version.

## Features

- Modern dashboard layout with sidebar navigation and top status header
- Home dashboard with readiness, tasks, and certification summary
- Daily Study Planner with company-wise generated tasks
- Topics Library for CSE placement preparation
- Company Guide for TCS, Infosys, Wipro, Accenture, Cognizant, Capgemini, HCL, Tech Mahindra, Deloitte, IBM, and LTIMindtree
- Repeated Questions page with company, category, and search filters
- Certifications page with suggestions by skill category
- Mock Test Scheduler for aptitude, coding, SQL, DBMS, and company-specific tests
- Progress Tracker with completion percentages and progress bars
- Persistent data using `localStorage`
- Responsive design for desktop, tablet, and mobile screens

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- localStorage

## How To Run

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown by Vite. It is usually:

```text
http://localhost:5173
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Screenshots

Add screenshots here before final submission.

### Home Dashboard

![Home Dashboard](screenshots/home-dashboard.png)

### Daily Study Planner

![Daily Study Planner](screenshots/daily-study-planner.png)

### Company Guide

![Company Guide](screenshots/company-guide.png)

### Progress Tracker

![Progress Tracker](screenshots/progress-tracker.png)

## Future Enhancements

- Add user authentication and cloud sync
- Add backend database support
- Add downloadable study plans
- Add mock test score analytics
- Add AI-based question recommendations
- Add resume preparation and project explanation modules
- Add calendar reminders for scheduled mock tests
- Add dark mode

## Project Status

Version 1 is complete as a frontend-only placement preparation dashboard. It is ready for local demonstration and academic submission.
