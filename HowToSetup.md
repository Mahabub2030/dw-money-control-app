# HowToSetup

Digital Wallet Client: React + Vite + Redux Toolkit (RTK Query) + Tailwind + Shadcn UI.

## Requirements

- Node.js 20 or newer
- bun 10 or newer
- A running Digital Wallet API (only for API mode, see below)

## 1. Local development

```bash
bun ci
cp .env.example .env
bun run dev
```

The app opens at http://localhost:3000.

## 2. Choose a data source

Edit `.env`:

| Mode                           | Settings                                                                                |
| ------------------------------ | --------------------------------------------------------------------------------------- |
| Mock (no backend, sample data) | TODO: set the mock flag documented in `.env.example` (for example `VITE_USE_MOCK=true`) |
| Real API                       | `VITE_API_BASE_URL=http://localhost:5000/api` (your API address)                        |

All variables are documented with comments in `.env.example`.

## 3. First demo login

Use the sample accounts (TODO: replace with the real seeded credentials):

| Role  | Email             | Password  |
| ----- | ----------------- | --------- |
| Admin | admin@example.com | Admin@123 |
| Agent | agent@example.com | Agent@123 |
| User  | user@example.com  | User@123  |

Each role lands on its own dashboard. Opening a page for another role redirects away.

## 4. Run the tests

```bash
bun test
```

TODO: confirm this matches the `test` script in `package.json`.

## 5. Production build

```bash
bun ci
bun run build
```

The output is in `dist/`. It is static, so any web server can host it.

### Option A: VPS (Nginx)

1. Copy `dist/` to `/var/www/digital-wallet`.
2. Nginx server block:
   ```nginx
   server {
     listen 80;
     server_name your-domain.com;
     root /var/www/digital-wallet;
     index index.html;
     location / { try_files $uri /index.html; }
   }
   ```
3. Reload Nginx and add HTTPS with `certbot --nginx`.

### Option B: Docker

```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN bun ci
COPY . .
RUN bun run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
```

```bash
docker build -t digital-wallet-client .
docker run -d -p 80:80 digital-wallet-client
```

`VITE_` variables are baked in at build time, so set them before `bun run build`.

## 6. Branding changes

- App name and logo: TODO (for example `index.html` title and `src/assets/`).
- Colours and fonts: `tailwind.config` and the CSS variables in `src/index.css`.
- Shadcn components: `src/components/ui/`.
