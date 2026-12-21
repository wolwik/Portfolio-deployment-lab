# Portfolio Deployment Lab

## Project Overview

Portfolio Deployment Lab documents the containerization and remote deployment of a frontend application using Docker, Jenkins, and SSH. Source code is stored in GitHub; Jenkins checks out the repository, transfers the project files to a separate Ubuntu deployment server, and runs Docker Compose remotely.

The project is under active development. This README describes the implementation currently present in the repository and distinguishes it from planned work.

## Project Status

**Implemented**

- Docker multi-stage build for the frontend, served by Nginx.
- Docker Compose service definition, host port mapping, restart policy, and container health check.
- Jenkins pipeline stages for SCM checkout, file transfer, and remote deployment.
- Jenkins SCM polling configured for one-minute intervals.
- SSH key-based Jenkins-to-deployment-server authentication using the Jenkins Credentials Store entry `deploy-vm2-key`.
- Rsync-over-SSH transfer with selected files excluded.

**Not implemented or not verified in the repository**

- Automated application or integration tests are not run by the Jenkins pipeline.
- Post-deployment health and external availability verification are not implemented.

## Architecture

GitHub is the source repository. A Jenkins server on a separate Ubuntu virtual machine polls SCM and runs the pipeline. It authenticates to a second Ubuntu virtual machine, the deployment server, using an SSH key managed by Jenkins. The deployment server builds and runs the application with Docker Compose; Nginx serves the built frontend from the container.

```mermaid
flowchart LR
    GH[GitHub repository] -->|SCM polling and checkout| J[Jenkins VM]
    J -->|rsync over SSH| D[Deploy VM]
    J -->|SSH: docker compose up -d --build| D
    D -->|builds and runs| C[Docker Compose application container]
    C --> N[Nginx serves frontend on container port 80]
```

The pipeline target address is configured in the Jenkinsfile. It is intentionally not repeated here.

## Technology Stack

- **GitHub** — source code hosting and SCM polling target.
- **Jenkins** — pipeline execution on a dedicated Ubuntu virtual machine.
- **SSH** — key-based authentication and remote command execution.
- **rsync** — repository file transfer from Jenkins to the deployment server.
- **Docker / Docker Compose** — image build and container lifecycle management.
- **Node.js 22 Alpine** — build stage in the Dockerfile.
- **Nginx Alpine** — static frontend web server in the runtime image.
- **React and Vite** — frontend application and production build tooling.

## Infrastructure Setup

The intended infrastructure uses two separate Ubuntu virtual machines:

1. **Jenkins server** — hosts Jenkins and runs the pipeline.
2. **Deploy server** — has a dedicated deployment user and hosts the application using Docker Compose.

Jenkins Credentials Store contains the SSH credential with ID `deploy-vm2-key`. The pipeline binds its private key to a temporary file and obtains the associated username from that credential. SSH uses `IdentitiesOnly=yes` so the supplied key is used for authentication. The private key is not stored in the repository.

The deployment destination directory used by the pipeline is `/opt/portfolio-deployment-lab/`. Ensure the deployment user has the required access to this directory and the Docker commands used by the pipeline.

## Containerization

The Dockerfile uses a multi-stage build:

1. Uses `node:22-alpine`, installs dependencies with `npm ci`, and creates the production frontend bundle with `npm run build`.
2. Uses `nginx:alpine` to serve the generated `dist` files from `/usr/share/nginx/html`.
3. Copies `nginx/default.conf` into the Nginx configuration directory. The configuration serves the single-page frontend and falls back to `index.html` for paths that do not match a file.

Docker Compose defines one service named `app`, builds the image from the repository, and names the resulting image `portfolio-image:latest` and container `portfolio`. It maps host port `8000` to container port `80` and uses the `unless-stopped` restart policy.

The Compose health check runs `wget -q --spider http://127.0.0.1/` inside the container every 30 seconds, with a five-second timeout and three retries.

The `.dockerignore` excludes `node_modules`, `dist`, `.git`, `.env`, and `.env.*` from the Docker build context, while allowing `.env.example`.

## CI/CD Pipeline

The pipeline is defined in `Jenkinsfile` and has three stages:

1. **Checkout** — runs Jenkins `checkout scm` to check out the configured repository revision.
2. **Transfer Files** — obtains the SSH username and private key from Jenkins credential `deploy-vm2-key`, then runs:

   ```sh
   rsync -avz --delete \
     --exclude='.git' \
     --exclude='node_modules' \
     --exclude='.env*' \
     -e "ssh -i $SSH_KEY -o IdentitiesOnly=yes" \
     ./ "$SSH_USER@<DEPLOY_HOST>:/opt/portfolio-deployment-lab/"
   ```

   `<DEPLOY_HOST>` represents the target configured in the Jenkinsfile; it is a placeholder, not a literal command value. The transfer synchronizes the workspace over SSH. `--delete` removes destination files that are no longer present in the transferred source, while the listed exclusions are omitted.
3. **Deploy** — uses the same Jenkins credential to connect over SSH, then runs the following commands on the deployment server:

   ```sh
   set -e
   cd /opt/portfolio-deployment-lab
   docker compose up -d --build
   docker ps
   ```

   `docker compose up -d --build` builds or rebuilds the image and starts the service in the background. `docker ps` lists running containers.

The pipeline runs `post` actions that print a success or failure message. SCM polling is configured with `* * * * *` (once per minute). See *Testing and Verification* for current test and verification limits.

## Deployment Workflow

```mermaid
flowchart TD
    A[Jenkins polls SCM every minute] --> B{Repository changes detected?}
    B -->|No| A
    B -->|Yes / build triggered| C[Checkout source with checkout scm]
    C --> D[Load SSH key and username from Jenkins Credentials Store]
    D --> E[Transfer workspace with rsync over SSH]
    E --> F[Connect to deploy server over SSH]
    F --> G[Run docker compose up -d --build]
    G --> H[Run docker ps]
    H --> I{Pipeline stage result}
    I -->|Success| J[Print deployment successful]
    I -->|Failure| K[Print pipeline failed]
```

See *Testing and Verification* for current test and verification limits.

## Testing and Verification

No test files or automated test stage are included in the repository's current deployment pipeline. The frontend package defines `npm run build` and `npm run lint`, but neither command is invoked by the Jenkinsfile. The Docker image build invokes `npm ci` and `npm run build`.

The Compose health check is configured for the running container, but the Jenkins pipeline does not wait for its result or inspect the container's health status. Its `docker ps` command only lists running containers; the pipeline does not verify application availability with an external HTTP check.

## Screenshots

Add screenshots in this section when available. Do not include private addresses, credentials, or other sensitive values.

- **Jenkins pipeline** — Jenkins pipeline view showing the checkout, transfer, and deploy stages.

  ![Jenkins pipeline view](screenshots/jenkins-pipeline.png)

- **Deployment container** — deployment server container listing after a deployment; host-specific and sensitive details are redacted.

  ![Deployment server container listing](screenshots/deployment-container.png)

- **Deployed application** — frontend as viewed in a browser after deployment.

  ![Deployed application in browser](screenshots/deployed-application.png)

## Future Improvements

**Planned**

- Add automated checks to the pipeline, such as the existing lint command and relevant application tests.
- Add explicit post-deployment verification, including checking container health and confirming an HTTP response.
- Move the deployment host configuration out of the Jenkinsfile into managed Jenkins configuration.
- Document a repeatable infrastructure provisioning and server setup process.
- Add the actual screenshots listed above after capturing and reviewing them for sensitive information.
