 
# 🏢 E-KAYDI Management System

**An Integrated Business Management Platform**

E-KAYDI is an integrated business management system designed for supermarkets, stores, wholesalers, and pharmacies. It brings Inventory Management, Warehouse Management, and Point of Sale (POS) together to help businesses manage their daily operations, monitor stock, process sales, and maintain organized business records.

## 📦 Core Modules

### 📦 1. Inventory Management

### 🏭 2. Warehouse Management

### 🛒 3. Point of Sale (POS)

## 🛠️ Technology Stack

The following technologies and tools are selected for the E-KAYDI project.

### 🎨 Frontend

- ![React](https://cdn.simpleicons.org/react/61DAFB) React.js
- ![TypeScript](https://cdn.simpleicons.org/typescript/3178C6) TypeScript
- ![TanStack](https://cdn.simpleicons.org/reactquery/FF4154) React Query (TanStack Query)
- ![Redux](https://cdn.simpleicons.org/redux/764ABC) React Redux

### ⚙️ Backend

- ![NestJS](https://cdn.simpleicons.org/nestjs/E0234E) NestJS
- ![Node.js](https://cdn.simpleicons.org/nodedotjs/5FA04E) Node.js
- ![Express](https://cdn.simpleicons.org/express/000000) Express.js
- ![TypeORM](https://cdn.simpleicons.org/typeorm/FE0803) TypeORM
- 🔐 JWT Authentication
- 🔑 Argon2
- 🔗 Slugify
- ![Socket.IO](https://cdn.simpleicons.org/socketdotio/010101) Socket.IO

### 🗃️ Database and Caching

- ![PostgreSQL](https://cdn.simpleicons.org/postgresql/4169E1) PostgreSQL
- ![Neon](https://cdn.simpleicons.org/neon/00E599) Neon
- ![Redis](https://cdn.simpleicons.org/redis/FF4438) Redis

### ☁️ Cloud and Media

- ![Vercel](https://cdn.simpleicons.org/vercel/000000) Vercel
- ![Cloudinary](https://cdn.simpleicons.org/cloudinary/3448C5) Cloudinary

### 🧪 Testing and API Development

- 🧪 Supertest
- ![Postman](https://cdn.simpleicons.org/postman/FF6C37) Postman

### 💻 Development Tools

- ![Git](https://cdn.simpleicons.org/git/F05032) Git
- ![GitHub](https://cdn.simpleicons.org/github/181717) GitHub
- 💻 Zed
- 💻 Visual Studio Code
- 💻 WebStorm

## 🚀 Project Setup

### 📋 Prerequisites

- ![Bun](https://cdn.simpleicons.org/bun/000000) Bun
- ![Node.js](https://cdn.simpleicons.org/nodedotjs/5FA04E) Node.js
- ![PostgreSQL](https://cdn.simpleicons.org/postgresql/4169E1) PostgreSQL access
- ![Git](https://cdn.simpleicons.org/git/F05032) Git

### 📥 Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd YOUR_PROJECT_DIRECTORY
```

Install dependencies:

```bash
bun install
```

### ▶️ Running the Application

Use the scripts configured in the project's `package.json`.

Typical NestJS development commands:

```bash
bun run start
bun run start:dev
```

Production command, when configured:

```bash
bun run start:prod
```

## 🧪 Testing

E-KAYDI uses the following selected testing tools:

- **Postman:** Manual API development and endpoint testing.
- **Supertest:** Automated HTTP API integration testing.

Test commands depend on the scripts configured in `package.json`.

## 🗄️ Database

E-KAYDI uses PostgreSQL as its relational database and TypeORM for object-relational mapping.

Neon is selected as the hosted PostgreSQL platform.

Database changes must be handled carefully to preserve business records and maintain data integrity.

## 🔐 Security and Data Integrity

Security and data integrity are important considerations throughout E-KAYDI development.

Key engineering considerations include:

- 🔑 Password hashing using Argon2.
- 🔐 JWT-based authentication.
- 🏢 Business-level data isolation.
- 👥 Role and permission enforcement where implemented.
- 🛡️ Input validation and controlled API access.
- 🔄 Transaction-safe operations for critical business workflows.
- 📦 Protection against unauthorized stock and sales operations.
- 🔒 Secure handling of environment variables and credentials.

These are engineering requirements and must be verified through implementation and testing. They are not claims that every security control is already complete.

## ☁️ Deployment and Infrastructure

Selected platforms and services:

- **Vercel:** Application deployment.
- **Neon:** PostgreSQL hosting.
- **Cloudinary:** Image and media management.
- **Redis:** Caching and temporary data management.

Actual deployment configuration depends on the application's production setup.

## 🧭 Development Principles

E-KAYDI development follows these principles:

- 📊 Maintain accurate and consistent business records.
- 🔐 Protect customer and business data.
- 🛡️ Avoid unauthorized changes to existing data.
- 📦 Keep inventory and sales operations consistent.
- 🏗️ Use clear and maintainable application architecture.
- 🧪 Test critical workflows before production deployment.
- 📖 Document implemented functionality accurately.

## 🚧 Project Status

E-KAYDI is under active development.

The technologies listed above represent the selected project stack. Individual modules, integrations, security controls, and deployment configurations should be considered complete only after implementation and verification.

## 📄 License

This project is proprietary software. All rights reserved.

Unauthorized copying, modification, distribution, or commercial use is prohibited without prior written permission.
