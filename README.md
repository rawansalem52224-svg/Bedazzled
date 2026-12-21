# Bedazzled Youth website

Next.js site for Bedazzled Youth, hosted on Vercel. Most words on the site live in
[`src/lib/content.ts`](src/lib/content.ts); gallery pieces and events live in
[`src/lib/data.ts`](src/lib/data.ts).

## Applications dashboard and Stories publishing

The site has a built-in team system (same structure as The Cortex Letter):

- **Write for us** (`/write-for-us`): people make an account and apply to be a blog writer.
- **Applications for every position** land in **Admin → Applications** (`/admin/applications`),
  with filters by position (Volunteers, Blog writers) and status. Approving a blog writer
  gives their account a writer dashboard automatically.
- **Writing posts**: you and approved writers write in a word-processor-style editor at
  `/dashboard/new`. Posts save as drafts; click **Publish** to put them on the Stories page.
  You can edit, unpublish, or delete any post from **Admin → All posts**.

To add a new position, add it to [`src/lib/positions.ts`](src/lib/positions.ts) and to the
`position` check in [`supabase/schema.sql`](supabase/schema.sql).

### One-time setup (about 15 minutes)

These features need a free Supabase database. Until it's connected, the rest of the site works
normally and these pages say applications open soon.

1. **Create a project.** Sign in at [supabase.com](https://supabase.com) with the Bedazzled Youth
   Gmail and create a new project (free tier). Save the database password in your password manager.
2. **Run the schema.** In the project, open **SQL Editor → New query**, paste everything in
   [`supabase/schema.sql`](supabase/schema.sql), and click **Run**.
3. **Set the site address.** In **Authentication → URL Configuration**, set **Site URL** to
   `https://bedazzled-five.vercel.app` and add `https://bedazzled-five.vercel.app/auth/callback`
   under **Redirect URLs**. (This makes confirmation and password-reset emails link back to the site.)
4. **Copy two keys.** In **Project Settings → API**, copy the **Project URL** and the
   **anon public** key. (Never use the `service_role` key on the website.)
5. **Add them to Vercel.** In Vercel, open the project → **Settings → Environment Variables** and add
   `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` with those values. Then
   **Deployments → ⋯ → Redeploy** so the site picks them up.
6. **Create your account** at `/signup` on the live site and confirm it from your inbox.
7. **Make yourself the admin.** Back in the SQL Editor, run (with the email you signed up with):
   ```sql
   update public.profiles set role = 'admin' where id =
     (select id from auth.users where email = 'bedazzledyouth.org@gmail.com');
   ```
   Sign in again and a **Dashboard** link appears at the top of the site.

### Security notes

- Only an admin can change anyone's role. The database refuses any attempt by a signed-in user
  to promote themselves (see `protect_profile_role` in the schema).
- Volunteers can apply without an account; blog writers must sign in so approval can grant access.
- The Volunteer page shows the on-site form once the Supabase env vars are set. Until then it falls back to the Google Form.
- Post text is cleaned on the server before it's saved and again before it's shown, so a writer
  can't add scripts to the site.

## Running it locally

```bash
npm install
cp .env.local.example .env.local   # optional: fill in the Supabase values
npm run dev
```

Open http://localhost:3000.
