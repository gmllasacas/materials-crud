# Raw Material & Product Management Demo

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![Sequelize](https://img.shields.io/badge/Sequelize-52B0E7?style=flat&logo=sequelize&logoColor=white)
![Vue.js](https://img.shields.io/badge/Vue.js_2-4FC08D?style=flat&logo=vuedotjs&logoColor=white)
![BootstrapVue](https://img.shields.io/badge/BootstrapVue-563D7C?style=flat&logo=bootstrap&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat&logo=mysql&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat&logo=sqlite&logoColor=white)

English | [Español](README.es.md)

> **Note:** This project was created as a technical challenge for a job application.

Full-stack web application for registering and listing raw material deliveries (`entregas`) and products (`productos`), with form validation and CSV export.

## Structure

- `backend/` - Node.js, Express, and Sequelize REST API supporting MySQL or SQLite via `.env`
- `frontend/` - Vue 2 and BootstrapVue single-page application

## Quick Start

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` to choose `DB_DIALECT=mysql` (with your MySQL credentials) or `DB_DIALECT=sqlite` (with `DB_STORAGE=./database.sqlite`).

Seed initial products and start the server:

```bash
npm run seed
npm start
```

The API runs on `http://localhost:3000` by default.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run serve
```

The frontend runs on `http://localhost:8080` by default and reads `VUE_APP_API_URL` from `frontend/.env`.
