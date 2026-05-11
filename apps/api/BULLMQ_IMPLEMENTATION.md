# BullMQ Async Store Generation Implementation

## Overview

The store generation process has been refactored to use **BullMQ** for asynchronous job processing. This eliminates blocking behavior and allows the API to respond immediately to clients while long-running tasks (blueprint generation, product fetching, database operations) happen in the background.

## Architecture

### Components

1. **Queue Configuration** (`src/utils/queue-config.ts`)
   - Redis connection setup
   - BullMQ queue initialization
   - Queue event listeners
   - Graceful shutdown handlers

2. **Worker** (`src/workers/store-generation.worker.ts`)
   - Processes store generation jobs from the queue
   - Handles blueprint generation
   - Creates store and product records
   - Updates merchant references
   
   - Tracks job progress (10%, 40%, 60%, 75%, 90%, 100%)
   - Implements retry logic (3 attempt[ ]s with exponential backoff)
   - Updates GenerationJobModel with results or errors

3. **Controller** (`src/controllers/v1/store/create-merchant-store.ts`)
   - Creates a GenerationJob record with "pending" status
   - Enqueues the job to BullMQ
   - Returns **202 Accepted** response immediately with jobId

4. **Job Status Endpoints** (`src/controllers/v1/store/get-generation-job-status.ts`)
   - `GET /v1/store/generation/:jobId/status` - Check single job status
   - `GET /v1/store/generation/list/all` - List all jobs for merchant

## API Changes

### Store Creation (Now Async)

**Endpoint:** `POST /v1/store/create-store-from-prompt`

**Before:**

```
Response: 201 Created
{
  "status": "success",
  "data": { /* full store object */ }
}
```

**After:**

```
Response: 202 Accepted
{
  "status": "accepted",
  "message": "Store generation job has been queued",
  "data": {
    "jobId": "64f1a2b3c4d5e6f7g8h9i0j1",
    "queueId": "1",
    "status": "pending"
  }
}
```

### Check Job Status

**Endpoint:** `GET /v1/store/generation/:jobId/status`

**Response (Pending):**

```json
{
  "status": "success",
  "data": {
    "jobId": "64f1a2b3c4d5e6f7g8h9i0j1",
    "status": "pending",
    "storeId": null,
    "prompt": "...",
    "errorMessage": null,
    "createdAt": "2024-05-08T...",
    "updatedAt": "2024-05-08T..."
  }
}
```

**Response (Completed):**

```json
{
  "status": "success",
  "data": {
    "jobId": "64f1a2b3c4d5e6f7g8h9i0j1",
    "status": "completed",
    "storeId": "64a1b2c3d4e5f6g7h8i9j0k1",
    "prompt": "...",
    "errorMessage": null,
    "createdAt": "2024-05-08T...",
    "updatedAt": "2024-05-08T..."
  }
}
```

**Response (Failed):**

```json
{
  "status": "success",
  "data": {
    "jobId": "64f1a2b3c4d5e6f7g8h9i0j1",
    "status": "failed",
    "storeId": null,
    "prompt": "...",
    "errorMessage": "Failed to generate products: API error",
    "createdAt": "2024-05-08T...",
    "updatedAt": "2024-05-08T..."
  }
}
```

### List Generation Jobs

**Endpoint:** `GET /v1/store/generation/list/all?limit=10&offset=0`

**Response:**

```json
{
  "status": "success",
  "data": {
    "jobs": [
      {
        "jobId": "...",
        "status": "completed",
        "storeId": "...",
        "prompt": "...",
        "errorMessage": null,
        "createdAt": "2024-05-08T...",
        "updatedAt": "2024-05-08T..."
      }
    ],
    "pagination": {
      "total": 42,
      "limit": 10,
      "offset": 0
    }
  }
}
```

## Environment Setup

### Required Environment Variables

Add to your `.env` file:

```env
# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_DB=0
# REDIS_PASSWORD=your_password  # Optional

# Queue Configuration
QUEUE_CONCURRENCY=2  # Adjust based on server capacity
```

### Setup Redis Locally

**Using Docker:**

```bash
docker run -d --name redis -p 6379:6379 redis:latest
```

**Using Homebrew (macOS):**

```bash
brew install redis
redis-server
```

**Using apt (Linux):**

```bash
sudo apt-get install redis-server
redis-server
```

## Installation

Install dependencies:

```bash
cd apps/api
pnpm install
```

## Job Lifecycle

```
┌─────────────────────────────────────────────────┐
│ Client POST /create-store-from-prompt           │
└─────────────┬───────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────┐
│ Controller: Create GenerationJob (pending)      │
│ Enqueue to BullMQ                               │
└─────────────┬───────────────────────────────────┘
              │
              ▼ (202 Accepted immediately)
┌─────────────────────────────────────────────────┐
│ Client receives jobId                           │
│ Can poll /generation/:jobId/status              │
└─────────────────────────────────────────────────┘

              ▼ (Parallel: Background)
┌─────────────────────────────────────────────────┐
│ Worker picks up job from queue                  │
│ Status: running (10%)                           │
└─────────────┬───────────────────────────────────┘
              │
              ├─→ Generate blueprint (40%)
              ├─→ Generate products (60%)
              ├─→ Create store (75%)
              ├─→ Update merchant (85%)
              ├─→ Create products (90%)
              └─→ Update job status (100%)
              │
              ▼
┌─────────────────────────────────────────────────┐
│ Job completed or failed                         │
│ GenerationJobModel updated with results         │
│ Client can fetch via status endpoint             │
└─────────────────────────────────────────────────┘
```

## Monitoring & Debugging

### Check Queue Status

```bash
# Connect to Redis
redis-cli

# View queue keys
KEYS store-generation*

# Get queue stats
HGETALL bull:store-generation:stats
```

### View Logs

The worker logs all activity:

- Job progress updates (10%, 40%, 60%, etc.)
- Job completion
- Job failures with error reasons
- Worker initialization and errors

### Retry Policy

- **Attempts:** 3 retries
- **Backoff:** Exponential (2s delay, increases exponentially)
- **On Final Failure:** Job status set to "failed", error message stored in GenerationJobModel

## Frontend Integration

### Polling for Job Completion

```typescript
// Option 1: Poll every 2 seconds
const pollJobStatus = async (jobId: string) => {
  const maxAttempts = 300; // 10 minutes max
  let attempts = 0;

  while (attempts < maxAttempts) {
    const response = await fetch(`/v1/store/generation/${jobId}/status`);
    const { data } = await response.json();

    if (data.status === "completed") {
      // Store ready! Navigate to store page
      return data.storeId;
    }

    if (data.status === "failed") {
      // Show error to user
      throw new Error(data.errorMessage);
    }

    // Still pending, wait and retry
    await new Promise((resolve) => setTimeout(resolve, 2000));
    attempts++;
  }

  throw new Error("Job timeout");
};
```

### WebSocket Alternative (Future Enhancement)

Consider implementing Socket.io for real-time job updates instead of polling:

- Worker emits progress events
- Client receives updates instantly
- Better user experience

## Performance Impact

### Before (Synchronous)

- Client waits for entire process (5-30 seconds depending on API response times)
- Server blocks on long operations
- Poor user experience

### After (Asynchronous)

- Client receives response immediately (< 100ms)
- Operations happen in background worker
- Non-blocking for API server
- Can handle multiple concurrent generation requests

## Database Changes

The `GenerationJobModel` schema already supports the job tracking:

- Tracks job status: pending → running → completed/failed
- Stores storeId on completion
- Stores error message on failure
- Uses timestamps for job creation and completion

No schema migrations needed.

## Troubleshooting

### Redis Connection Issues

**Error:** `ECONNREFUSED 127.0.0.1:6379`

**Solution:**

1. Ensure Redis is running: `redis-cli ping` (should return PONG)
2. Check REDIS_HOST and REDIS_PORT in .env
3. If using remote Redis, verify connection string and firewall

### Jobs Not Processing

**Error:** Worker not picking up jobs

**Solution:**

1. Check worker initialization in index.ts
2. Verify Redis connection
3. Check worker logs for errors

### Memory Leaks

**Setup:** Ensure `removeOnComplete` and `removeOnFail` are true in queue config to prevent accumulation of completed job data.

## Future Enhancements

1. **WebSocket Integration:** Real-time progress updates
2. **Bull UI Dashboard:** Visual job monitoring interface
3. **Job Scheduling:** Schedule store generation at specific times
4. **Rate Limiting:** Limit jobs per user/merchant
5. **Email Notifications:** Notify user when store is ready
6. **Job Analytics:** Track performance metrics
