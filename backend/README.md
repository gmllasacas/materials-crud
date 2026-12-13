# Node.js and Vue.js demo

Objective: Create a web application using JavaScript

    1. Enter new raw products
    2. Enter new products
    3. Validation of the forms used
    4. Reports

## Node.js server with Express, Sequelize y MySQL 

Backend side of the project (In spanish)

[Frontend side of the project](https://github.com/gmllasacas/demo_vue)

## Install

Execute the command to install the required modules. 

```
npm install
```
Copy `.env.example` to `.env` and configure your environment variables:

- For **MySQL** (`DB_DIALECT=mysql`): create a MySQL database (default `database`) and set `DB_HOST`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME` in `.env`.
- For **SQLite** (`DB_DIALECT=sqlite`): set `DB_DIALECT=sqlite` and `DB_STORAGE=./database.sqlite` in `.env` (no external database server required).

Then execute the command to start the server on the port 3000, also this create some tables

```
node server.js
```

Finally, populate the initial `productos` records:

```
npm run seed
```

## TODO 

    4. Reports

## Execution

The backend server should be running on:

[http://localhost:3000/](http://localhost:3000/)
