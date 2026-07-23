# Supabase Integration & Setup Guide

This guide walks you through setting up a Supabase database, creating the `enquiries` table, configuring Row-Level Security (RLS) for public inserts, and deploying the environment variables on Vercel.

---

## Step 1: Create a Supabase Project

1. Sign in to your [Supabase Console](https://supabase.com).
2. Click **New Project** and select or create an organization.
3. Choose a project name (e.g., `Compilage Enquiries`), a secure database password, and a region close to your target audience.
4. Click **Create new project** and wait for the database setup to complete.

## Step 2: Create the Database Table

We need to create an `enquiries` table in your database. 

1. From the left sidebar in your Supabase dashboard, click on **SQL Editor**.
2. Click **New Query** to open an editor window.
3. Paste the following SQL query and click **Run** (or press Ctrl + Enter / Cmd + Enter):

```sql
create table public.enquiries (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  message text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
```

## Step 3: Configure Row Level Security (RLS)

To secure your database, we enable Row-Level Security (RLS). This ensures that public users can **only insert** new enquiries from the website, but **cannot view, edit, or delete** any entries.

1. Paste the following SQL query in the **SQL Editor** and click **Run**:

```sql
-- Enable Row Level Security
alter table public.enquiries enable row level security;

-- Create policy to allow anonymous insert only
create policy "Enable public insert for anonymous users" on public.enquiries
  for insert
  to anon
  with check (true);
```

*Note: With this policy, anyone browsing your website can securely submit a message, but only you (as the admin/owner) can read, update, or delete entries using your Supabase dashboard or service keys.*

## Step 4: Get API Credentials & Setup Local Environment

To allow your React application to connect to Supabase, you need two credentials:
- **Project URL**: The base URL of your Supabase project.
- **Anon Public API Key**: A public key that is safe to use in your client-side React app.

### 1. Retrieve the Keys:
1. In your Supabase dashboard, click on the **Project Settings** (gear icon) at the bottom of the left sidebar.
2. Under project settings, select **API**.
3. Locate the **Project URL** (under API Settings) and copy it.
4. Locate the `anon` / `public` API key (under Project API keys) and copy it.

### 2. Configure Locally:
Create a file named `.env.local` in the root of your project (this file is already listed in `.gitignore` and will not be committed) and paste the following content:

```env
VITE_SUPABASE_URL=your_copied_project_url
VITE_SUPABASE_ANON_KEY=your_copied_anon_key
```

## Step 5: Configure Environment Variables on Vercel

Since your app is currently hosted on Vercel, you need to add these environment variables in your Vercel project settings so the deployed build can securely connect to Supabase.

1. Go to your [Vercel Dashboard](https://vercel.com/dashboard).
2. Select your project (e.g., `compilage-website`).
3. Click on the **Settings** tab at the top.
4. From the left-hand menu, select **Environment Variables**.
5. Add the following two environment variables:

   - **Key:** `VITE_SUPABASE_URL`  
     **Value:** *[Your Supabase Project URL]*  
     **Environments:** Development, Preview, Production  

   - **Key:** `VITE_SUPABASE_ANON_KEY`  
     **Value:** *[Your Supabase Anon Public Key]*  
     **Environments:** Development, Preview, Production  

6. Click **Save**.

### Redeploy:
After saving the environment variables, you must trigger a deployment so that Vite can inject the new variables into your static build.
- Go to the **Deployments** tab in Vercel.
- Locate your latest deployment, click the three dots, and select **Redeploy**.

---

## Verification & Safe Fallbacks

Our React application has been built with an automatic **local fallback mode**.
- If the environment keys `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are not set (e.g., in a fresh clone of your repository), the application will print a helpful warning to the developer console and gracefully perform a mock local submission. This ensures your app never crashes locally.
- Once you set the environment keys (locally or on Vercel), the contact form will automatically switch to saving enquiries to Supabase database. You can instantly view new entries by visiting your **Table Editor** on the Supabase dashboard!

