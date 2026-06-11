# Easely Architecture Diagram

![Architecture diagram](architecture-diagram.svg)

## Mermaid source

```mermaid
flowchart TB
  %% Define color-coded classes
  classDef web stroke:#818cf8,fill:#eef2ff;
  classDef api stroke:#2dd4bf,fill:#f0fdfa;
  classDef infra stroke:#4ade80,fill:#f0fdf4;

  %% Web layer
  subgraph Web
    A[Next.js Dashboard] -->|"POST /store/create (upload)"| APIServer[API Server]
    A -->|"GET/POST (data fetch)"| APIServer
  end
  class Web,A web

  %% API / Backend layer
  subgraph Backend
    APIServer -->|"write/read data"| MongoDB[(MongoDB)]
    APIServer -->|"enqueue jobs"| Queue[BullMQ Queue]
    Queue -->|"store jobs"| Redis[(Redis)]
    Redis -->|"dispatch job"| Worker[Worker Process]
    Worker -->|"store results"| MongoDB
    Worker -->|"submit request"| ExternalLLM[Groq / LLM]
    Worker <-->|"LLM response (process)"| ExternalLLM
    APIServer -->|"upload files"| S3["AWS S3 Bucket"]
    APIServer <-->|"download files"| S3
  end
  class Backend,APIServer,Queue,Worker,ExternalLLM,Redis api

  %% Infra layer
  class MongoDB,S3 infra
```

## Overall context

This diagram shows a typical web application architecture with three layers:

Web layer (client/UI) — A Next.js dashboard.
API/Backend layer — Application logic and background task handling.
Infrastructure layer (data/storage) — Databases, cache, and storage.

## Web Layer

Next.js Dashboard (A)
The user-facing web interface that customers interact with.
It performs:

POST /store/create (upload): sends form data or content to the API.
GET/POST (data fetch): fetches information or triggers backend actions.
Both of these use standard HTTP requests to communicate with the API server.

## API / Backend Layer

API Server (APIServer)
The main backend service that:

Processes incoming web requests.
Reads and writes data to MongoDB.
Enqueues heavy or asynchronous jobs into a queue (BullMQ).
Handles file uploads/downloads to S3 Bucket.

## BullMQ Queue (Queue)

A message queue that temporarily stores job requests from the API.
The queue ensures asynchronous background work — useful for tasks like store generation, or AI API calls.

## Worker Process (Worker)

A background service that:

Pulls tasks from the BullMQ queue (dispatch job).
Runs CPU- or network-intensive jobs.
Writes results back to MongoDB.
Calls an external LLM (Groq / LLM) to perform AI-powered reasoning or generation tasks.
Receives responses from the LLM and returns outcomes to the database/API layer.

## External LLM (Groq / LLM)

Represents integration with an external AI service.
The Worker sends a request (submit request) and later processes the LLM’s response.

## AWS S3 Bucket

Used for storing and retrieving large files (images).
The API server uploads to S3 and may also download when needed.

## Infrastructure Layer

### MongoDB

The main application database storing persisted data — user profiles, stores, transactions, or generated reports.

### Redis

A fast in-memory cache that accelerates reads/writes or holds ephemeral session data.

## Arrows and Data Flow Labels

The labeled arrows explain the direction and intent of communication:

Upload / POST → data moves upstream from the client to the backend.
Download / GET → data fetched downstream back to the client.
Enqueue / Dispatch → task submission from API to queue, and from queue to worker.
Submit / Response → communication to/from the external LLM.
Write/read / Cache / Upload → database, caching, or file operations.
