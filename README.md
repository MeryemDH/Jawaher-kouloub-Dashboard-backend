# jaweherkouloub Admin Dashboard

This is the repository for the **jaweherkouloub Admin Dashboard** backend application built with **Express.js** and **Sequelize** (MySQL).

---

## Useful links

- [GitHub Dashboard Frontend Repository](https://github.com/MeryemDH/Jawaher-kouloub-Dashboard.git)

---

## Prerequisites

| Requirement          | Summary                                 |
| -------------------- | --------------------------------------- |
| Node.js (>= 22.15.0) | Server runtime for JavaScript           |
| npm (>= 10.x)        | Package manager                         |
| MySQL (>= 8.x)       | Database for storing application data   |

---

## Requirements

### Node.js

```
$ sudo apt-get update
$ curl -sL https://deb.nodesource.com/setup_22.x | sudo -E bash -
$ sudo apt install nodejs
$ node -v
v22.15.0
$ npm -v
10.9.2
```

### MySQL

```
$ sudo apt update
$ sudo apt install mysql-server
$ sudo systemctl start mysql
$ mysql --version
```

Create the database:

```
$ mysql -u root -p
mysql> CREATE DATABASE <database_name> CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

---

## Technologies

- Backend framework: **Express.js**
- ORM: **Sequelize**
- Database: **MySQL** (driver `mysql2`)
- Language: JavaScript (CommonJS)
- Authentication: **Passport** + **passport-jwt**, JWT stored in an **HTTP-only cookie**
- Password hashing: **bcryptjs**
- File uploads: **Multer**
- Validation: **validator**
- Environment management: **dotenv**
- Logging: **morgan**
- Development: **nodemon**

---

## Getting Started 🚀

Clone this repository:

```
$ git clone https://github.com/MeryemDH/Jawaher-kouloub-Dashboard-backend.git
$ cd Jawaher-kouloub-Dashboard-backend
```

Install dependencies:

```
$ npm install
```

---

## Setup environments

Create a `.env` file at the root of the project:

```
$ touch .env
```

Fill it with your environment variables:

```
PORT=xxxxxxxxxx
NODE_ENV=xxxxxxxxxx
HOST=xxxxxxxxxx
USER=xxxxxxxxxx
PASSWORD=xxxxxxxxxx
DATABASE=xxxxxxxxxx
DATABASEPORT=xxxxxxxxxx
CONNECTIONLIMIT=xxxxxxxxxx
PRIVATE_KEY=xxxxxxxxxx
PASSWORD_ADMIN=xxxxxxxxxx
```

| Variable          | Description                                                    |
| ----------------- | -------------------------------------------------------------- |
| `PORT`            | Port the API listens on (default `3000`)                       |
| `NODE_ENV`        | `development` or `production` (enables `secure` cookies)       |
| `HOST`            | MySQL host                                                     |
| `USER`            | MySQL user                                                     |
| `PASSWORD`        | MySQL password                                                 |
| `DATABASE`        | MySQL database name                                            |
| `DATABASEPORT`    | MySQL port (usually `3306`)                                    |
| `CONNECTIONLIMIT` | Max connections in the Sequelize pool (default `10`)           |
| `PRIVATE_KEY`     | Secret used to sign JWT tokens                                 |
| `PASSWORD_ADMIN`  | Password of the initial admin account                          |

> Never commit the `.env` file. Make sure your MySQL credentials point to an existing database.

---

## Database setup

The connection is configured in `BDconnection.js` and is checked at startup (`Connexion à la base de données réussie !`).

To create the `Users` table and the initial admin account, uncomment the following lines at the bottom of `models/users.models.js`, start the server once, then comment them again:

```js
createTables();
createAdmin();
```

---

## Running the application

### Development

```
$ npm run server
```

### Production

```
$ npm start
```

The API is available at `http://localhost:<PORT>/api`.

> CORS is configured to accept requests from the frontend at `http://localhost:3000` with credentials (cookies). Run the API on a different port (e.g. `PORT=5000`) if the frontend uses port 3000.

---

## Scripts

| Script   | Description                                   |
| -------- | --------------------------------------------- |
| `start`  | Start the app with Node (`node ./bin/www`)    |
| `server` | Start in development mode with nodemon watch  |

---

## API endpoints

| Method | Route                                         | Auth          | Description                          |
| ------ | --------------------------------------------- | ------------- | ------------------------------------ |
| POST   | `/api/login`                                  | Public        | Log in, sets the JWT cookie          |
| GET    | `/api/me`                                     | JWT + ADMIN   | Get the connected admin's profile    |
| POST   | `/api/logout`                                 | JWT           | Log out, clears the JWT cookie       |
| GET    | `/api/categories`                             | JWT + ADMIN   | List all categories                  |
| GET    | `/api/categories/category`                    | JWT + ADMIN   | Get one category                     |
| POST   | `/api/categories/insertcategory`              | JWT + ADMIN   | Create a category                    |
| POST   | `/api/categories/rechercheCategories`         | JWT           | Search categories                    |
| GET    | `/api/souscategories`                         | JWT + ADMIN   | List sub-categories with categories  |
| POST   | `/api/souscategories/souscategory`            | JWT + ADMIN   | Get one sub-category by name         |
| POST   | `/api/souscategories/insertsouscategory`      | JWT + ADMIN   | Create a sub-category                |
| POST   | `/api/citations/add?sousCategoryName=<name>`  | Public        | Create a citation with an image      |

Uploaded images are served statically from `/uploads`.

---

## Folder structure

- `bin`
  - `www`: Entry point of the application, creates the HTTP server and listens on `PORT`.
- `app.js`: Express app configuration (CORS, middlewares, Passport, model associations and routes).
- `BDconnection.js`: Sequelize instance and MySQL connection using environment variables.
- `models`: Sequelize model definitions.
  - `users.models.js`: Users (admin accounts) + helpers to create the table and the admin.
  - `Categories.models.js`: Categories.
  - `SousCategoies.models.js`: Sub-categories (belongs to a category).
  - `Citations.models.js`: Citations.
  - `Image.models.js`: Images linked to citations.
- `controllers`: Business logic for each resource (users, profile, categories, sub-categories, citations).
- `routes`: Express routers mapping URLs to controllers, protected with Passport and roles.
- `security`: Authentication and authorization.
  - `passport.js`: JWT strategy reading the token from the `token` HTTP-only cookie.
  - `Rolemiddelware.js`: `inRole` middleware and `ROLES` constants.
- `middelwares`: Custom Express middlewares.
  - `upload.js`: Multer configuration (images only: jpeg, jpg, png, webp) stored in `uploads/images/<sousCategoryName>`.
- `validation`: Input validation helpers (`Login.js`, `isEmpty.js`).
- `uploads`: Uploaded files served statically.

---
