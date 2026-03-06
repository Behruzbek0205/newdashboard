# Fullstack Application

Bu loyiha React.js frontend va Express.js backend bilan yaratilgan to'liq fullstack ilova.

## Struktura

```
fullstackk/
├── frontend/          # React.js frontend
├── config/           # Database konfiguratsiyasi
├── controller/       # Controller fayllari
├── models/          # Sequelize modellar
├── routes/          # Express routes
├── validation/      # Joi validation
├── swagger/         # Swagger dokumentatsiya
├── index.js         # Backend entry point
└── package.json     # Root package.json
```

## O'rnatish

### 1. Barcha dependencies ni o'rnatish

```bash
npm run install-all
```

Bu buyruq root va frontend dependencies ni o'rnatadi.

### 2. Environment o'zgaruvchilari

Root papkasida `.env` fayl yarating:

```env
PORT=5432
DB_NAME=your_database_name
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_HOST=localhost
DB_PORT=5432
```

Frontend papkasida `.env` fayl yarating:

```env
REACT_APP_API_URL=http://localhost:5432
```

## Ishga tushirish

### Barcha serverlarni bir vaqtda ishga tushirish

```bash
npm run dev
```

Bu buyruq backend va frontend serverlarini bir vaqtda ishga tushiradi.

### Alohida ishga tushirish

**Backend:**
```bash
npm run server
```

**Frontend:**
```bash
npm run client
```

## API Endpoints

- Backend: `http://localhost:5432`
- Frontend: `http://localhost:3000`
- Swagger: `http://localhost:5432/swagger`

## Xususiyatlar

- ✅ User CRUD operatsiyalari
- ✅ Product CRUD operatsiyalari
- ✅ Card CRUD operatsiyalari
- ✅ Address CRUD operatsiyalari
- ✅ Admin CRUD operatsiyalari
- ✅ AdminPay CRUD operatsiyalari
- ✅ Swagger API dokumentatsiyasi
- ✅ Joi validation
- ✅ PostgreSQL database
- ✅ Sequelize ORM
- ✅ React Router
- ✅ Modern UI

## Texnologiyalar

**Backend:**
- Node.js
- Express.js
- Sequelize
- PostgreSQL
- Joi
- Swagger

**Frontend:**
- React.js
- React Router DOM
- Axios
- CSS3

