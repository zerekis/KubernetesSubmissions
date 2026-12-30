# Log output
A simple application that generates a random UUID on startup,
stores it in memory, and prints it with a timestamp every 5 seconds.

## Build Docker image
docker build -t log-output:1.11 .

## Deploy to Kubernetes
k3d image import log-output:1.11 -c k3s-default

kubectl apply -f manifest/

## View application logs
kubectl get pods -l app=log-output
kubectl logs -f deployment/log-output

## Exercise 1.7

Added an HTTP endpoint that returns the latest timestamp and the same UUID.
Added a Kubernetes Service and Ingress to access the application through a browser.


## Exercise 1.9

The Ingress now routes requests to both Log output and Ping-pong applications.

- `/` routes to Log output.
- `/pingpong` routes to Ping-pong.

## Exercise 1.10

Split Log output into two containers:
- log-writer generates a UUID and writes timestamps to a shared file.
- log-reader reads the file and returns its contents over HTTP.
The containers share an emptyDir volume.

## Exercise 1.11

Log output and Ping-pong now share a PersistentVolume through a PVC.
Log output reads the Ping / Pongs counter from the shared volume
and displays it together with the timestamp and UUID.


## Exercise 2.1: Connecting pods
Gets the Ping Pong counter through HTTP GET /pings instead of reading a shared counter file.
Uses a shared volume between containers for the log file.

## Exercise 2.3: namespace
kubectl get pods -l app=log-output -n exercises
kubectl logs -f deployment/log-output -n exercises

Moved Log output to the `exercises` namespace.
