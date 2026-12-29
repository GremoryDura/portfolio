GREMORY PORTFOLIO V5 — ADMIN DASHBOARD

WHAT'S NEW
- Private admin area at /admin/ for managing projects, images, profile text, links, background and commission status.
- Supabase Auth protects the dashboard. Supabase database stores portfolio data; Supabase Storage stores uploaded images.
- Public website continues to work with its built-in sample layout until Supabase is connected.

IMPORTANT SECURITY
- Only put the Supabase Project URL and anon/public key in supabase-config.js.
- NEVER put a service_role or secret key in this website.
- In Supabase Authentication settings, turn OFF public sign-ups. Create your own admin user manually in Authentication > Users > Add user.
- The SQL policies allow authenticated users to manage portfolio content. This is safe only if public sign-ups are disabled and you only create trusted admin accounts.

SETUP (one-time)
1. Create a free project at https://supabase.com/ and wait for it to finish provisioning.
2. In Supabase, open SQL Editor > New query. Paste the full contents of SUPABASE-SETUP.sql and click Run.
3. Go to Project Settings > API (or Data API / API Keys). Copy the Project URL and the anon/public key.
4. Open supabase-config.js in this project. Replace YOUR_SUPABASE_PROJECT_URL and YOUR_SUPABASE_ANON_PUBLIC_KEY with those values. Do not use the service_role key.
5. Go to Authentication > Providers / Sign In settings and disable Allow new users to sign up (wording may vary).
6. Go to Authentication > Users > Add user. Create your own email/password admin account. Confirm the user if Supabase asks.
7. Upload the whole contents of this folder to your GitHub repository, commit, then let Vercel deploy it. If already deployed from GitHub, commit these changes to the connected repository.
8. Open https://YOUR-DOMAIN/admin/ and sign in with the account you created.

USING THE DASHBOARD
- Projects: add/edit/delete projects, choose category, game/client, sort order, description and upload an image.
- Profile & Links: change the hero tagline, bio, about text, guns.lol / Discord / Roblox URLs and Discord username.
- Appearance: choose OPEN (green) or CLOSED (red), and upload a new background.
- Changes are saved in Supabase. Refresh the public site to see updates.

NOTES
- Image uploads are limited to 15 MB and common image types (JPG, PNG, WebP, GIF).
- For custom domains, add your Vercel domain to Supabase Auth > URL Configuration > Redirect URLs if you later enable additional auth flows.
- This is a static Vercel site plus Supabase; no Vercel server function or paid database is required for this setup.
