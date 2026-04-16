# S.R.T. Vidyamandir - School Website PRD

## Original Problem Statement
Develop an upgraded version of https://srtvidyamandir.com/home that retains core design and functional intent but significantly enhances customization and backend capabilities. Modern UI with custom components, admin dashboard, authentication, and data management.

## Architecture
- **Frontend**: React 19 + Tailwind CSS + Shadcn UI + Framer Motion
- **Backend**: FastAPI (Python) + MongoDB (Motor async driver)
- **Auth**: JWT (httpOnly cookies) + bcrypt password hashing
- **Design**: "Organic & Earthy" theme - Playfair Display + Outfit fonts

## User Personas
1. **Public Visitors** - Parents, students browsing school info
2. **Applicants** - Students/parents applying for admission
3. **Admin** - School staff managing content, reviewing applications

## Core Requirements
- [x] Landing page with hero, marquee, about, stats, academics, events, gallery, contact
- [x] Admissions page with application form + document checklist
- [x] Admin authentication (JWT-based)
- [x] Admin dashboard with CRUD for announcements, events
- [x] Admission applications viewer
- [x] Contact messages viewer
- [x] Responsive design across all devices
- [x] Smooth scroll navigation + animations

## What's Been Implemented (Apr 16, 2026)
- Full landing page with all 7 sections
- Admissions form with document accordion
- Admin login + protected dashboard
- Announcements CRUD
- Events CRUD
- Admissions viewer
- Contact messages viewer
- Stats API endpoint
- Admin seeding on startup
- Cookie-based JWT auth

## Prioritized Backlog
### P0 (Critical)
- None remaining

### P1 (High)
- Image/file upload for gallery management
- Admission status update from dashboard
- Email notifications for new applications

### P2 (Medium)
- Multi-role auth (Teacher/Student portals)
- Calendar integration for events
- Google Maps embed for location
- Search/filter in admin tables
- Export admissions data to CSV

### P3 (Low)
- Dark mode toggle
- Multi-language support (Hindi/Marathi)
- Social media feed integration
- Blog/News section
