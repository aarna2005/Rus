#!/bin/bash
echo "Building Docker image..."
docker build -t htmlapp-container:latest .

echo "Deploying to Kubernetes..."
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml

echo "Checking status..."
kubectl get pods
kubectl get svc

