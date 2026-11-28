# nodejs-docker-ci-cd-pipeline
Node.js + TypeScript project with Jest, Supertest, Docker, Docker Compose, GitHub Actions CI/CD, Docker Hub, MongoDB, Nginx, and automated AWS EC2 deployment.
# Node.js Docker CI/CD Pipeline

A production-oriented DevOps project demonstrating how to build, test, containerize, and deploy a Node.js + TypeScript backend application using modern DevOps tools.

## 🚀 Tech Stack

- **Backend:** Node.js, TypeScript, Express.js
- **Database:** MongoDB
- **Testing:** Jest, Supertest
- **Containerization:** Docker, Docker Compose
- **Reverse Proxy:** Nginx
- **CI/CD:** GitHub Actions
- **Image Registry:** Docker Hub
- **Cloud Deployment:** AWS EC2

## 📌 Project Features

- REST API development using Node.js and TypeScript.
- Unit testing using Jest.
- API integration testing using Supertest.
- Dockerfile with multi-stage builds.
- Docker Compose for managing multiple containers.
- MongoDB containerization and persistent volumes.
- Nginx reverse proxy configuration.
- Automated testing through GitHub Actions.
- Automated Docker image builds and pushes to Docker Hub.
- Docker image tagging using Git commit SHA.
- Automated deployment to AWS EC2 through SSH.
- Pulling the latest application image and restarting containers.

## 🏗️ CI/CD Architecture

```text
Developer
    |
    | Git Push
    v
GitHub Repository
    |
    v
GitHub Actions
    |
    v
Run Jest + Supertest
    |
    v
Build Docker Image
    |
    v
Tag Image with Git Commit SHA
    |
    v
Push Image to Docker Hub
    |
    v
SSH into AWS EC2
    |
    v
Pull Docker Image
    |
    v
Docker Compose Up
    |
    v
Nginx Reverse Proxy
    |
    v
Live Application
```

## 📂 Project Structure

```text
nodejs-docker-ci-cd-pipeline/
│
├── src/
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   ├── routes/
│   └── server.ts
│
├── tests/
│   ├── unit/
│   └── integration/
│
├── nginx/
│   └── default.conf
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── Dockerfile
├── docker-compose.yml
├── docker-compose.prod.yml
├── .dockerignore
├── package.json
└── tsconfig.json
```

## ⚙️ Local Development

### 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/nodejs-docker-ci-cd-pipeline.git

cd nodejs-docker-ci-cd-pipeline
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Tests

```bash
npm test
```

### 4. Start Application

```bash
npm run dev
```

## 🐳 Docker Commands

### Build Docker Image

```bash
docker build -t nodejs-app .
```

### Run Container

```bash
docker run -p 5000:5000 nodejs-app
```

### Start Services Using Docker Compose

```bash
docker compose up -d --build
```

### View Container Logs

```bash
docker compose logs -f
```

### Stop Containers

```bash
docker compose down
```

## 🔄 CI/CD Pipeline

GitHub Actions automates the deployment process whenever code is pushed to the configured branch.

1. Checkout the latest source code.
2. Install project dependencies.
3. Execute Jest and Supertest test cases.
4. Build the Docker image.
5. Tag the image using the Git commit SHA.
6. Push the image to Docker Hub.
7. Connect to AWS EC2 using SSH.
8. Pull the updated Docker image.
9. Deploy containers using Docker Compose.

## 🔐 GitHub Actions Secrets

Configure the following secrets in your GitHub repository:

| Secret | Description |
|---|---|
| `DOCKERHUB_USERNAME` | Docker Hub username |
| `DOCKERHUB_TOKEN` | Docker Hub access token |
| `EC2_HOST` | AWS EC2 public IP |
| `EC2_USERNAME` | EC2 SSH username |
| `EC2_SSH_KEY` | EC2 private SSH key |

## ☁️ AWS EC2 Deployment

The EC2 instance will:

- Run Docker and Docker Compose.
- Pull application images from Docker Hub.
- Run application, MongoDB, and Nginx containers.
- Manage deployments through Docker Compose.
- Expose the application through the Nginx reverse proxy.

## 🎯 Learning Objectives

This project demonstrates practical experience with:

- Backend development and automated testing.
- Docker image creation and container management.
- Container networking and persistent storage.
- CI/CD pipeline automation.
- Docker Hub image versioning.
- AWS EC2 deployment.
- Production reverse proxy configuration.
- Automated application updates.

## 👨‍💻 Author

**Indramani Mishra**

GitHub: [indramani-1mishra](https://github.com/indramani-1mishra)

Portfolio: [indramani-mishra-portfolio.vercel.app](https://indramani-mishra-portfolio.vercel.app)

---

⭐ If you find this project useful, feel free to explore the repository and its implementation.
