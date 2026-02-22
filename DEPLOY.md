# Deploy Levi Retreat 2026 to GitHub & Vercel

## Step 1: Add project to GitHub

### 1.1 Create a new repository on GitHub

1. Go to [github.com](https://github.com) and sign in.
2. Click the **+** icon (top right) → **New repository**.
3. Fill in:
   - **Repository name:** `levi-retreat-2026` (or any name you prefer)
   - **Description:** Levi Retreat 2026 — iGaming executive retreat website (optional)
   - **Visibility:** Public
   - Leave **"Add a README"** unchecked (you already have code locally).
4. Click **Create repository**.

### 1.2 Push your code to GitHub

Run these commands in your terminal (replace `YOUR_USERNAME` with your GitHub username):

```bash
cd "/Users/sianiakozhan/web site"

# Add GitHub as remote (replace YOUR_USERNAME and levi-retreat-2026 if you used a different repo name)
git remote add origin https://github.com/YOUR_USERNAME/levi-retreat-2026.git

# Push your code
git branch -M main
git push -u origin main
```

If GitHub asks you to sign in, use a Personal Access Token (Settings → Developer settings → Personal access tokens) instead of your password.

---

## Step 2: Deploy on Vercel

### 2.1 Sign up and import

1. Go to [vercel.com](https://vercel.com) and sign up (use **Continue with GitHub** for the simplest setup).
2. After logging in, click **Add New…** → **Project**.
3. Select your **levi-retreat-2026** repository (or the name you chose).
4. Click **Import**.

### 2.2 Configure the project (Vercel will auto-detect most settings)

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install` (default)

If these values are correct, click **Deploy**.

### 2.3 Wait for deployment

Vercel will build and deploy. In a minute or two you’ll get a URL like:

**https://levi-retreat-2026.vercel.app**

(Exact URL depends on your project and account.)

### 2.4 Custom domain (optional)

In your Vercel project: **Settings → Domains** → add your own domain if you want.

---

## Automatic deploys

After this setup, every `git push` to `main` will trigger a new deployment on Vercel. No extra steps needed.
