# Finance Fusion Hub V2

This version keeps the existing public design/content but fixes the main structural and security problems found in the supplied ZIP.

## What was fixed
- Added Supabase Auth admin login at `admin/login.html`.
- Added an admin guard before the consultation dashboard loads.
- Added `supabase/SECURITY_RLS.sql` for consultations, contact messages, insurance quotes and admin roles.
- Fixed the Supabase URL in `js/supabase.js` (removed `/rest/v1/`).
- Added a working contact form handler and missing `css/contact.css`.
- Added a working motor insurance estimator and missing `css/motor-insurance.css`.
- Added missing financial calculator functions in `js/calculators.js`.
- Fixed the admin message modal class toggle.
- Added consultation status updates: New, Contacted, Confirmed, Completed, Cancelled.
- Made dashboard date calculations use Africa/Nairobi.
- Fixed the missing/case-sensitive logo path by providing `images/logo/Logo.png`.
- Added basic privacy policy, terms, disclaimer and 404 pages.
- Added redirects for legacy links.

## Supabase setup — do this before publishing V2
1. Open Supabase Dashboard for the Finance Fusion Hub project.
2. Go to Authentication > Users and create the administrator account using your real admin email and a strong password.
3. Open SQL Editor and run `supabase/SECURITY_RLS.sql`.
4. At the bottom of that SQL file, insert your Auth user's UUID into `public.admin_users` and set the role to `super_admin`.
5. Test the public consultation form while logged out.
6. Test `/admin/login.html` with the admin account.
7. Confirm an anonymous browser cannot select rows from `consultations`.

## Netlify
Publish the contents of the V2 folder as the site root. Do not upload the ZIP file itself. If using Netlify Git deployment, commit the V2 files and deploy from the repository root.

## Important
The Supabase anon/publishable key may appear in browser JavaScript. Never put a Supabase service-role/secret key in HTML, CSS or frontend JS.
