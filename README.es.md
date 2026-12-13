# Demo de Gestion de Entregas y Productos

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![Sequelize](https://img.shields.io/badge/Sequelize-52B0E7?style=flat&logo=sequelize&logoColor=white)
![Vue.js](https://img.shields.io/badge/Vue.js_2-4FC08D?style=flat&logo=vuedotjs&logoColor=white)
![BootstrapVue](https://img.shields.io/badge/BootstrapVue-563D7C?style=flat&logo=bootstrap&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat&logo=mysql&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat&logo=sqlite&logoColor=white)

[English](README.md) | Español

> **Nota:** Este proyecto fue desarrollado como un reto técnico para una postulación laboral.

Aplicacion web full-stack para registrar y listar entregas de materia prima (`entregas`) y productos (`productos`), con validacion de formularios y exportacion a CSV.

## Estructura

- `backend/` - API REST con Node.js, Express y Sequelize compatible con MySQL o SQLite mediante `.env`
- `frontend/` - Aplicacion SPA con Vue 2 y BootstrapVue

## Inicio Rapido

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edita `backend/.env` para usar `DB_DIALECT=mysql` (con tus credenciales de MySQL) o `DB_DIALECT=sqlite` (con `DB_STORAGE=./database.sqlite`).

Carga los productos iniciales e inicia el servidor:

```bash
npm run seed
npm start
```

La API se ejecuta en `http://localhost:3000` por defecto.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run serve
```

El frontend se ejecuta en `http://localhost:8080` por defecto y lee `VUE_APP_API_URL` desde `frontend/.env`.
