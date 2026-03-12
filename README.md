# Location link

Send a link; when someone clicks it and allows location access, you can see their location.

## How it works

1. **You**: Open the app → click **Create new link** → you get two URLs:
   - **Share link** (`/t/xxxxx`) — send this to the person. When they open it, the page asks for their location.
   - **View link** (`/view/xxxxx`) — only you open this to see captured locations (and “Open in Google Maps”).

2. **The other person**: Opens the share link → browser shows “This site wants to know your location” → if they allow, their coordinates are sent and they see “Thanks!”.

3. **You**: Open the view link to see each click with time and a link to Google Maps.

**Note:** Location is only sent if the user **allows** it when the browser asks. The app does not track anyone without that permission.

## Run locally

```bash
npm install
npm start
```

Then open **http://localhost:3000** in your browser.

- Create a link on the home page.
- Share the **track** link (e.g. `http://localhost:3000/t/abc123`) with someone.
- Use the **view** link (`http://localhost:3000/view/abc123`) to see locations.

## Deploy online (use from anywhere)

To send the link to anyone in the world, put the app online. **Render.com** (free) is the easiest:

### Option A: Render (recommended, free HTTPS URL)

1. **Put your code on GitHub**
   - Create a new repo at https://github.com/new
   - Push this folder (e.g. `git init`, `git add .`, `git commit -m "loc link"`, then add the repo as `origin` and push).

2. **Deploy on Render**
   - Go to **https://render.com** and sign up (free).
   - Click **New +** → **Web Service**.
   - Connect your GitHub account and select the repo with this project.
   - Settings:
     - **Build command:** `npm install`
     - **Start command:** `npm start`
   - Click **Create Web Service**.

3. **Use your public link**
   - After deploy you get a URL like `https://loc-link-xxxx.onrender.com`.
   - Open that URL → click **Create new link** → share the **track** link (e.g. `https://loc-link-xxxx.onrender.com/t/abc123`) with anyone.
   - They can be anywhere; when they open it and allow location, you’ll see it on your **view** link.

**Note:** On the free tier, the app may sleep after ~15 min of no use; the first visit after that can take a few seconds to wake up. Data is in memory and is lost when the app restarts.

### Option B: Glitch (no GitHub needed)

1. Go to **https://glitch.com** and sign up.
2. **New project** → **Import from GitHub** (or create a new app and paste the code).
3. If you created a new app: upload or paste `server.js`, `package.json`, and the `public/` folder.
4. Glitch runs `npm start` automatically. Your app URL is like `https://your-project.glitch.me`.
5. Open that URL, create a link, and share the `/t/...` link.

---

**HTTPS is required** for the browser to allow geolocation when the user is not on localhost. Render and Glitch both provide HTTPS.
