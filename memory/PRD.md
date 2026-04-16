# S.R.T. Vidyamandir - School Website PRD

## Original Problem Statement
Develop an upgraded version of https://srtvidyamandir.com/home with enhanced customization, backend capabilities, admin dashboard, and content management.

## Architecture
- **Frontend**: React 19 + Tailwind CSS + Shadcn UI + Framer Motion + Phosphor Icons
- **Backend**: FastAPI (Python) + MongoDB (Motor async driver)
- **Auth**: JWT (httpOnly cookies) + bcrypt password hashing
- **Storage**: Emergent Object Storage API for gallery images
- **Email**: Mock email service (console + DB logging, ready for real service)
- **Design**: "Organic & Earthy" theme - Playfair Display + Outfit fonts

## What's Been Implemented

### Phase 1 (Apr 16, 2026)
- Full landing page with 7 sections (hero, marquee, about, stats, academics, events, gallery, contact, footer)
- Admissions page with form + document checklist accordion
- Admin JWT login + protected dashboard
- CRUD for announcements & events
- Contact form

### Phase 2 (Apr 16, 2026)
- **Object Storage Gallery**: Image upload via Emergent Object Storage, blob-based image display, category filtering, soft-delete
- **Admission Status Updates**: Approve/reject/waitlist dropdown with DropdownMenu, email notifications on status change
- **Mock Email Notifications**: Both admin + applicant notified on admission submission, contact form, and status changes. Stored in DB for admin visibility
- **Search/Filter**: All admin tables have search bars. Admissions has status + class filters. Events has category filter
- **CSV Export**: Admissions and contact messages exportable as CSV with active filters applied

## Prioritized Backlog
### P1 (High)
- Real email service integration (replace mock with Resend/SendGrid)
- Admission detail view modal
- Announcement edit functionality

### P2 (Medium)
- Multi-role auth (Teacher/Student portals)
- Google Maps embed for location
- Pagination for large datasets
- Dark mode toggle

### P3 (Low)
- Multi-language support (Hindi/Marathi)
- Social media feed integration
- Blog/News section
- Online fee payment
