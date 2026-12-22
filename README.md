# Auth & RBAC Service

> **Status:** Work in Progress (early implementation stage)

Authentication and Role-Based Access Control (RBAC) backend service built with **TypeScript**, **Node.js**, **Argon2id**, and **PostgreSQL 16**.

## Current Implementation

- **Password Cryptography (`src/crypto/password.ts`):** Password hashing and verification using `argon2id` with empty-input validation.
- **Domain Errors (`src/errors/EmptyPassword.ts`):** Explicit typed error handling for invalid password inputs.
- **Local Infrastructure (`docker-compose.yml`):** PostgreSQL 16 container setup via environment variables (`.env.example`).

## Planned Scope

- PostgreSQL relational schema for users, roles, and permissions (RBAC)
- JWT access/refresh token lifecycle and session revocation
- Authorization middleware and automated test suite

## Tech Stack

- TypeScript
- Node.js
- `argon2` (`argon2id`)
- PostgreSQL 16 (`pg`)
- Docker Compose
