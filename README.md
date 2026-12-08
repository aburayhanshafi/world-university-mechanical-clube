# World University Mechanical Club (WUMC) Website

A fast, mobile-friendly, no-backend website with a built-in **Admin Panel** so club officers can update everything without coding or SSH/server setup.

## Features
- **Pages**: Home, Committee (multi-year folders: 2026, 2027, ...), Events (year & event-wise photo/video archive with lightbox), and Contact.
- **Role-Based Admin Panel**:
  - **Super Admin**: Full control — Home page, Contact & Inbox, Committees, Events & Media, Users & Roles, Publish/Export.
  - **Content Editor**: Manage Committees (add future years, upload member photo, name, position, phone, email) and Events (add years, events, photos, videos).
- **Folder-Based Media Organization**:
  - Committee photos: `assets/committees/<year>/...`
  - Event photos & videos: `assets/events/<year>/<event-slug>/...`
- **No-Code Live Updates on GitHub Pages**:
  - Edit & preview immediately in your browser.
  - Click **Publish Changes to GitHub** in the **Publish / Export** tab using a GitHub Fine-Grained Personal Access Token (`Contents: Read & write`) — no SSH, no Git CLI, and no server required.

## Default Admin Logins
Change these passwords in **Admin Panel → Users & Roles** before publishing publicly:
- **Super Admin**: `superadmin` / `admin123`
- **Content Editor**: `editor` / `editor123`

## Quick Deploy to GitHub Pages
1. Create a public GitHub repository (for example, `wumc-website`).
2. Upload all files and folders from this directory (`index.html`, `styles.css`, `app.js`, `data/`, `assets/`, `README.md`).
3. Go to **Settings → Pages**, select **Deploy from a branch** → `main` / `/ (root)` → **Save**.
4. Open your live site URL shown on the Pages screen.
