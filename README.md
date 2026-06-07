PROBLEM:
When a celebrity posts content, millions of like requests
can hit the backend simultaneously.

Directly writing every like to Database can become a bottleneck.

SOLUTION:

    API
    ↓
    Redis Queue
    ↓
    Worker
    ↓
    Batch Insert
    ↓
    Database


FEATURES:
✔ Redis Queue
✔ Batch Processing
✔ Worker Architecture
✔ Horizontal Scaling
✔ Dockerized MongoDB
✔ Dockerized Redis
✔ Load Testing


HOW TO RUN:

docker compose up -d

node server.js

node load.js

node worker.js


ARCHITECTURE DIAGRAM:

                Load Generator
                       │
                       ▼
                 Express API
                       │
                       ▼
                 Redis Queue
                       │
          ┌────────────┴────────────┐
          ▼                         ▼
      Worker 1                 Worker 2
          │                         │
          └────────────┬────────────┘
                       ▼
                    MongoDB