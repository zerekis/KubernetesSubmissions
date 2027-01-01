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


## Kubernetes Access

The application is exposed using a Kubernetes NodePort Service.

- Service: `todo-app-svc`
- Service port: `1234`
- Application port: `3000`
- NodePort: `30080`

With the configured k3d port mapping, the application is available at:

http://localhost:8082/

## Exercise 1.8

Replaced NodePort with Ingress to access the Todo App.
The Service now uses ClusterIP, and the application is accessible at http://localhost:8081/.

## Exercise 1.12

The Todo App fetches and displays a random image from Picsum.
The image is available at `/image` and is cached for 10 minutes.
The cached image is stored in the persistent volume at `/app/files`.

## Exercise 1.13: The project, step 7

Added a todo input limited to 140 characters, a Send button, and a list of hardcoded todos.

## Exercise 2.2: The project, step 8
Added a separate todo-backend service. 
Todo App gets and displays todos from the backend. 
New todos can be created using the form.

Application: http://localhost:8081/todo

## Exercise 2.4: The project, step 9
Moved Todo App resources to the `project` namespace.

## Exercise 2.6: The project, step 10
Moved application configuration to environment variables.

## Exercise 2.8: The project, step 11

Todo Backend now stores todos in PostgreSQL instead of in memory.
PostgreSQL runs as a StatefulSet with one replica and persistent storage.
The backend receives database connection settings through environment variables and its password from a Kubernetes Secret.
