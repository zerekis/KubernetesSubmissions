# Ping-pong
A simple Node.js application that responds to GET requests
with "pong" and an increasing counter stored in memory.

## Build Docker image
docker build -t ping-pong:1.9 .

## Deploy to Kubernetes
k3d image import ping-pong:1.9 -c k3s-default
kubectl apply -f manifest/

## Access the application
curl http://localhost:8081/pingpong
