# Project Configuration

This section contains the configuration for our local build and deployment automation tool.
Please maintain this block exactly as formatted, as it is parsed by the deployment scripts.

```yaml:local-deploy-config
# ==========================================
# Local Build & Deploy Configuration
# ==========================================
project:
  name: "demo-app"
  version: "1.0.0"
  image_name: "demo-app-local"
  # Folder where the compiled artifact (e.g. .war or .ear) is generated
  artifact_parent_folder: "target"
  container_name: "demo-container"

# Environment variables to run the container with
environment:
  SPRING_PROFILES_ACTIVE: "local"
  DB_HOST: "localhost"
  DB_PORT: "5432"
  DB_USER: "admin"
  DB_PASS: "password"
  LOG_LEVEL: "DEBUG"

# Volumes to mount (format: host_path:container_path)
volumes:
  - "./logs:/app/logs"
  - "./config/application-local.yml:/app/config/application.yml"
```
