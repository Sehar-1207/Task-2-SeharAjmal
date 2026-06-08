# Task 2 Car Rental System

> An Express.js Car Rental API focusing on secure endpoint data flow.

![GitHub stars](https://img.shields.io/github/stars/Sehar-1207/Task-2-SeharAjmal?style=for-the-badge&logo=github) ![GitHub forks](https://img.shields.io/github/forks/Sehar-1207/Task-2-SeharAjmal?style=for-the-badge&logo=github) ![GitHub issues](https://img.shields.io/github/issues/Sehar-1207/Task-2-SeharAjmal?style=for-the-badge&logo=github) ![Last commit](https://img.shields.io/github/last-commit/Sehar-1207/Task-2-SeharAjmal?style=for-the-badge&logo=github) ![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=white) ![License](https://img.shields.io/badge/license-ISC-green?style=for-the-badge)

## 📑 Table of Contents

- [Description](#description)
- [Key Features](#key-features)
- [Use Cases](#use-cases)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Key Dependencies](#key-dependencies)
- [Available Scripts](#available-scripts)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Development Setup](#development-setup)
- [Contributing](#contributing)
- [License](#license)

## 📝 Description

Task 2 is a server-side Car Rental API built as part of the DecodeLabs Full Stack track. Developed using Express.js and JavaScript, this project provides a structured backend for managing car rental operations, with a strong focus on architectural integrity, logical consistency, and secure endpoint data flow.

The application is modularly structured, separating the server startup configuration in server.js from the central application routing and middleware in app.js. Additionally, it integrates a swagger.yaml file at the root level for API endpoint definition, alongside robust error handling to manage unhandled rejections during runtime.

## ✨ Key Features

- **🚗 Car Rental Operations API** — Exposes endpoints tailored for managing vehicle rentals and securing data flows.
- **📝 Swagger API Specification** — Includes a pre-configured swagger.yaml file for standardized API documentation.
- **🛡️ Graceful Error Handling** — Monitors unhandled promise rejections to prevent abrupt server crashes.
- **🏗️ Modular Server Architecture** — Separates server entry from application logic to improve testability.

## 🎯 Use Cases

- Backend foundation for a car rental web or mobile application.
- Reference implementation for secure Express.js routing and data flow structures.
- Testing endpoint responses against an OpenAPI-compliant Swagger specification.

## 🛠️ Tech Stack

- 🚀 **Express.js**
- 🟨 **JavaScript**

## ⚡ Quick Start

```bash

# 1. Clone the repository
git clone https://github.com/Sehar-1207/Task-2-SeharAjmal.git

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run start
```

## 📦 Key Dependencies

```
express: ^5.2.1
swagger-ui-express: ^5.0.1
yamljs: ^0.3.0
```

## 🚀 Available Scripts

- **test** — `npm run test`
- **start** — `npm run start`

## 🌐 API Endpoints

Detected endpoints (best-effort scan):

```
GET /
```

## 📁 Project Structure

```
.
├── app.js
├── package.json
├── server.js
└── swagger.yaml
```

## 🛠️ Development Setup

### Node.js / JavaScript
1. Install Node.js (v18+ recommended)
2. Install dependencies: `npm install` (or `yarn` / `pnpm install` / `bun install`)
3. Start the dev server: see the **Quick Start** above

## 👥 Contributing

Contributions are welcome! Here's the standard flow:

1. **Fork** the repository
2. **Clone** your fork: `git clone https://github.com/Sehar-1207/Task-2-SeharAjmal.git`
3. **Branch**: `git checkout -b feature/your-feature`
4. **Commit**: `git commit -m 'feat: add some feature'`
5. **Push**: `git push origin feature/your-feature`
6. **Open** a pull request

Please follow the existing code style and include tests for new behavior where applicable.

## 📜 License

This project is licensed under the **ISC** License.

---

