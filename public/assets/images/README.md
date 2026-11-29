# Frontend Image Assets

Store your portfolio images inside `frontend/public/assets/images/` so Vite serves them directly at `/assets/images/...` and the Laravel SQLite database can reference them by path:

- `profile/profile.jpg` — Hero and About profile photo (`/assets/images/profile/profile.jpg`)
- `projects/project-1.jpg` .. `project-6.jpg` — Project card thumbnails (`/assets/images/projects/...`)
- `testimonials/avatar-1.svg` .. `avatar-4.svg` — Testimonial avatars (`/assets/images/testimonials/...`)

To update your profile photo, simply replace `frontend/public/assets/images/profile/profile.jpg` (or update `hero_image` / `about_image` in the database via `PUT /api/profile`).
