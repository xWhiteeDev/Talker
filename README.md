# Talker
**Talker** is an open-source foundation for social media. It lets you build your own social platform on a simple, readable codebase.

Talker was built as a hobby project for the community.

![Feed](docs/feed.png)

## Tech stack

**Frontend**
- React
- React Router
- TypeScript
- TanStack Query
- Vite

**Backend**
- Node.js
- Express
- TypeScript
- MySQL
- Vitest

**Tools**
- Docker Compose
- Resend (e-mails)

## Running locally
Requires Node.js, Docker and Git.

```bash
git clone https://github.com/xWhiteeDev/Talker.git
cd Talker/backend
cp .env.example .env   # set the DB password and both JWT secrets
docker compose up -d
npm ci
npm run dev
```

Open second terminal from the `Talker` folder:

```bash
cd frontend
cp .env.example .env
npm ci
npm run dev
```

Open http://localhost:5173

### Verifying an account without an e-mail key
Leave the Resend variables empty, sign up, then run in `backend/`:

```bash
docker compose exec talker-db mysql -u root -p Talker -e 'UPDATE accounts SET status="verified" WHERE email="your@email.com";'
```

## Tests
`npm test` in `backend/`

## Features
- Sign up with e-mail verification sign in and log out
- Create posts like and comment them
- Pin a post to your widget
- Send and accept friend requests
- Write on your friends profile
- See suggested users based on mutual friends
- Add events to a calendar and invite your friends
- Add profiles to your favorites
- User profiles and search

## Known issues
- The layout is not responsive yet
- Some SQL queries need optimization
- ~Post times are shown in UTC instead of local time~
- Some `PostReaction` tests are outdated and fail

## Roadmap
- Active friends and trending hashtags
- Messages and notifications
- Dark mode
- Avatar upload and profile editing
- Private profiles
- Reporting posts and an admin panel
- Optional e-mail verification for local development
- Sign in with Google and Apple
  
## Screenshots
![Post](docs/post.png)
![Profile](docs/profile.png)
## License
MIT
