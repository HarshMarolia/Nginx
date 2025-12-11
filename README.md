# NGINX Load Balancer
This project demonstrates a simple load-balanced architecture using NGINX as a reverse proxy/load balancer and multiple Node.js backend containers, all orchestrated using Docker Compose.

## The setup includes:

### 1. NGINX Load Balancer

Receives all incoming traffic.

Forwards requests to backend containers using round-robin load balancing.

### 2. Node.js Backend Service

Simple Node server responding with its container hostname.

Multiple instances are spawned to demonstrate load balancing.

### 3. Docker Compose

Orchestrates all services.

Automatically creates a shared internal network.