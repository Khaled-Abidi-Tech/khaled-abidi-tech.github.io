# JobTrack — CO-OP application tracker

AI-assisted bilingual prototype. [Open the browser-only demo](https://khaled-abidi-tech.github.io/jobtrack/).

- React / Next.js frontend: create, edit, delete, search, filter and count applications.
- Browser demo: localStorage, fictional examples, no server required.
- Optional local backend: ASP.NET Core minimal API, PostgreSQL, parameterized SQL, validation and CRUD.
- Authentication, multi-user isolation, notifications and hosted API are **not implemented**. The backend binds to loopback only. Do not expose it publicly or submit sensitive information.

## Run locally

Requires Node.js (same version as portfolio CI), .NET 10 SDK and Docker Compose. From repository root, use three terminals. The commands below use Bash; on Windows use Git Bash or adapt environment variables to PowerShell.

1. Choose a strong local-only password (replace the placeholder in both environment variables) and start PostgreSQL:

```bash
export POSTGRES_PASSWORD='REPLACE_WITH_LOCAL_PASSWORD'
docker compose -f projects/jobtrack/compose.yml up -d
```

2. Start the API, using the same password:

```bash
export ConnectionStrings__JobTrack='Host=127.0.0.1;Database=jobtrack;Username=jobtrack;Password=REPLACE_WITH_LOCAL_PASSWORD'
dotnet run --project projects/jobtrack/api/JobTrack.Api.csproj --no-launch-profile
```

3. Start the portfolio with the local API enabled:

```bash
npm ci
NEXT_PUBLIC_JOBTRACK_API_URL=http://localhost:5088 npm run dev
```

Open http://localhost:3000/jobtrack/. If the API URL is omitted, the demo runs in localStorage mode.

## En français

Prototype bilingue assisté par IA pour suivre les candidatures CO-OP : ajout, édition, suppression, recherche, filtres et statistiques. La démonstration publique reste dans le navigateur. Le serveur ASP.NET Core et PostgreSQL peut être exécuté localement en suivant les étapes ci-dessus. Aucun serveur distant, compte utilisateur ou authentification n'est fourni. Ne pas exposer le serveur à Internet.

## API

| Method | Route | Effect |
|---|---|---|
| GET | /health | Readiness |
| GET | /applications | List entries |
| POST | /applications | Create entry |
| PUT | /applications/{id} | Replace entry |
| DELETE | /applications/{id} | Remove entry |

See the GitHub Actions quality workflow for build and smoke-test results.


## Optional public API — no sign-in / API publique sans compte

The root `render.yaml` deploys **public-demo mode only**, a free Docker web service with read-only fictional examples. It does not connect to PostgreSQL, accept visitor applications, or expose local CRUD. No database or paid resource is required. To enable the optional sample import after deployment, set the GitHub Pages repository variable `NEXT_PUBLIC_JOBTRACK_DEMO_API_URL` to the actual HTTPS Render service origin and rebuild. Browser entries are never transmitted to this service; PostgreSQL CRUD is still local-only.

Le mode public ne conserve aucune candidature et ne nécessite aucun compte. Il sert uniquement des exemples fictifs. Les vraies candidatures restent dans le navigateur ou dans l'instance PostgreSQL locale. Créer le service Render nécessite un compte d'hébergement autorisé; aucun compte JobTrack n'est requis. Le service gratuit peut se mettre en veille.
