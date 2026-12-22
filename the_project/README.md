# Todo App

Course project for University of Helsinki
DevOps with Kubernetes 2026.

## Exercise 1.2: The project, step 1

A minimal HTTP server built with Node.js.

### Features

- Uses the built-in Node.js HTTP module.
- Uses PORT environment variable.
- Default port is 3000.
- Logs the server startup message.
- Returns an HTTP 200 response.

### Docker

Build the image:

docker build -t todo-app:1.2 .


### Run the container with a custom port:

docker run --rm -e PORT=4000 -p 4000:4000 todo-app:1.2

### Kubernetes

### Import the image into the local k3d cluster:

k3d image import todo-app:1.2 -c k3s-default

### Deploy the application:

kubectl apply -f manifest/deployment.yaml
