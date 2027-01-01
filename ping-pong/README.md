# Ping-pong
A simple Node.js application that responds to GET requests
with "pong" and an increasing counter stored in a file on a PersistentVolume.

## Build Docker image
docker build -t ping-pong:2.7 .

## Deploy to Kubernetes
k3d image import ping-pong:2.7 -c k3s-default
kubectl apply -f manifest/

## Access the application
curl http://localhost:8081/pingpong

## Exercise 1.11
The Ping-pong counter is stored in a file on a PersistentVolume.
The counter is preserved when the Pod restarts.

## Exercise 2.1: Connecting pods
Added GET /pings endpoint to return the current Ping Pong counter.

## Exercise 2.2: namespace
Moved Ping-pong to the `exercises` namespace.

docker build -t ping-pong:2.1 .
k3d image import ping-pong:2.1 -c k3s-default

## Exercise 2.7: Stateful applications
Moved the Ping-pong counter to PostgreSQL.
PostgreSQL runs as a StatefulSet with persistent storage.
The counter is preserved when the PostgreSQL Pod restarts.
