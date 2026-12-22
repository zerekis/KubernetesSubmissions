# Log output
A simple application that generates a random UUID on startup,
stores it in memory, and prints it with a timestamp every 5 seconds.

## Build Docker image
docker build -t log-output:1.1 .

## Deploy to Kubernetes
k3d image import log-output:1.1 -c k3s-default

kubectl apply -f deployment.yaml

## View application logs
kubectl get pods -l app=log-output
kubectl logs -f deployment/log-output
