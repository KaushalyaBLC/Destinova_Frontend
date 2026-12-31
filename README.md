# Destinova Frontend

**Your Guiding Star to a Brighter Future!**

**Live:** https://destinova.project.chamathkaushalya.com · **Backend:** https://github.com/KaushalyaBLC/Destinova_Backend

Destinova is an AI-powered career guidance platform designed to help individuals in Sri Lanka explore career paths with confidence. The frontend is built using **React.js** for a dynamic and seamless user experience.

---

## Features
- **AI-Powered Assistance** – AI career guidance served by the [Destinova backend](https://github.com/KaushalyaBLC/Destinova_Backend).
- **Career Insights** – Real-time job market trends and career path recommendations.
- **Educational Resources** – Access to universities, vocational training, and certification programs.
- **Responsive UI** – Built with **Bootstrap** for a modern and mobile-friendly experience.

---

## Tech Stack
- **Frontend**: React.js, Bootstrap CSS
- **API Integration**: Axios
- **Routing**: React Router
- **Deployment**: Vercel

---

## Getting Started

### Prerequisites
Ensure you have the following installed:
- **Node.js**
- **Git**

### Clone the Repository
```sh
git clone https://github.com/KaushalyaBLC/Destinova_Frontend.git
cd Destinova_Frontend/destinova
```

### Install Dependencies
```sh
npm install
```

### Configure the API (optional)
The app uses the production backend (`https://destinova-backend.vercel.app`) by default.
To use another backend, copy `.env.example` to `.env` and set `VITE_API_URL`,
for example `http://localhost:3000` for a local backend.

### Start the Development Server
```sh
npm run dev
```

### Other Scripts
| Command | Purpose |
| --- | --- |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint the code |
| `npm test` | Run the component and unit tests (Vitest + Testing Library); CI runs lint, tests and build on every push |

---

## Deployment
Hosted on Vercel from the `destinova` folder. Every push to `main` deploys to production.
Set `VITE_API_URL` in the Vercel project only if the backend URL changes.

---

## License
This project is licensed under the **MIT License**.

---

## Contact
For inquiries, reach out via [chamathkaushalyack@gmail.com](mailto:chamathkaushalyack@gmail.com).

**Destinova – Your Guiding Star for Brighter Future!**
