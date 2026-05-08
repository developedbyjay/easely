# BullMQ Migration Guide

## Summary of Changes

This document outlines all changes made to implement asynchronous store generation using BullMQ and Redis.

## Files Created

### 1. **Queue Configuration**

- **Path:** `apps/api/src/utils/queue-config.ts`
- **Purpose:** Centralized Redis and BullMQ queue setup
- **Exports:** `storeGenerationQueue`, `redisClient`, `setupQueueEventListeners()`, `closeQueueConnections()`

### 2. **Store Generation Worker**

- **Path:** `apps/api/src/workers/store-generation.worker.ts`
- **Purpose:** Background worker that processes store generation jobs
- **Features:**
  - Progress tracking (10%, 40%, 60%, 75%, 90%, 100%)
  - Retry logic (3 attempts with exponential backoff)
  - Error handling and job status updates
  - Concurrency control via `QUEUE_CONCURRENCY` env var

### 3. **Job Status Controller**

- **Path:** `apps/api/src/controllers/v1/store/get-generation-job-status.ts`
- **Endpoints:**
  - `getGenerationJobStatus()` - Single job status
  - `listGenerationJobs()` - All jobs for merchant

### 4. **Environment Configuration**

- **Path:** `apps/api/.env.example`
- **Purpose:** Template showing required Redis environment variables

### 5. **Implementation Documentation**

- **Path:** `apps/api/BULLMQ_IMPLEMENTATION.md`
- **Purpose:** Detailed architectural documentation and usage guide

## Files Modified

### 1. **Package Dependencies**

- **File:** `apps/api/package.json`
- **Changes:**
  - Added `bullmq: ^5.8.0`
  - Added `redis: ^4.6.13`
- **Action Required:** Run `pnpm install` in `apps/api/`

### 2. **Store Creation Controller**

- **File:** `apps/api/src/controllers/v1/store/create-merchant-store.ts`
- **Changes:**
  - Removed synchronous store and product generation logic
  - Now enqueues job to BullMQ instead of processing directly
  - Returns **202 Accepted** instead of **201 Created**
  - Returns jobId instead of full store object
- **Backward Compatibility:** ❌ Breaking change - response format changed

### 3. **Application Entry Point**

- **File:** `apps/api/src/index.ts`
- **Changes:**
  - Initialize Redis connection on startup
  - Create and start store generation worker
  - Setup queue event listeners
  - Graceful shutdown for queue connections
- **Impact:** Server startup now includes queue initialization

### 4. **Store Routes**

- **File:** `apps/api/src/routes/v1/store.route.ts`
- **Changes:**
  - Added import for job status controllers
  - Added `GET /generation/:jobId/status` endpoint
  - Added `GET /generation/list/all` endpoint
  - Reordered endpoints (generation endpoints before store create)

### 5. **TypeScript Configuration**

- **File:** `apps/api/tsconfig.json`
- **Changes:**
  - Added path alias for `@services/*`
  - Added path alias for `@workers/*`

## Breaking Changes for Frontend

### Store Creation Endpoint

**Old Response (Synchronous):**

```http
POST /v1/store/create-store-from-prompt
Status: 201 Created

{
  "status": "success",
  "data": {
    "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
    "businessName": "My Store",
    "slug": "my-store",
    ...complete store object...
  }
}
```

**New Response (Asynchronous):**

```http
POST /v1/store/create-store-from-prompt
Status: 202 Accepted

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

## Frontend Implementation Changes

### Before (Synchronous)

```typescript
const response = await fetch("/v1/store/create-store-from-prompt", {
  method: "POST",
  body: JSON.stringify({ prompt }),
});

const { data } = await response.json();
// data.id is immediately available
navigateTo(`/dashboard/store/${data.id}`);
```

### After (Asynchronous)

```typescript
const response = await fetch("/v1/store/create-store-from-prompt", {
  method: "POST",
  body: JSON.stringify({ prompt }),
});

const { data } = await response.json();
const { jobId } = data;

// Poll for job completion
const maxAttempts = 300; // 10 minutes
let attempts = 0;

while (attempts < maxAttempts) {
  const statusResponse = await fetch(`/v1/store/generation/${jobId}/status`);
  const statusData = await statusResponse.json();

  if (statusData.data.status === "completed") {
    navigateTo(`/dashboard/store/${statusData.data.storeId}`);
    break;
  }

  if (statusData.data.status === "failed") {
    showError(`Store generation failed: ${statusData.data.errorMessage}`);
    break;
  }

  // Wait before polling again
  await new Promise((r) => setTimeout(r, 2000));
  attempts++;
}
```

### Recommended Frontend Pattern

Create a reusable hook:

```typescript
// apps/web/hooks/useStoreGeneration.ts
export function useStoreGeneration(onSuccess, onError) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const generateStore = async (prompt: string) => {
    setIsGenerating(true);

    try {
      // Create the job
      const response = await fetch("/v1/store/create-store-from-prompt", {
        method: "POST",
        body: JSON.stringify({ prompt }),
      });

      const { data } = await response.json();
      const { jobId } = data;

      // Poll for completion
      const pollResult = await pollJobCompletion(jobId);

      onSuccess(pollResult.storeId);
    } catch (error) {
      onError(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return { generateStore, isGenerating, progress };
}
```

## Deployment Changes

### Requirements

1. **Redis Server:** Must be running and accessible
2. **Environment Variables:** Configure Redis connection
3. **Network Access:** API server must access Redis

### Docker Deployment

**Add Redis service to docker-compose.yml:**

```yaml
services:
  redis:
    image: redis:latest
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  api:
    build: ./apps/api
    depends_on:
      redis:
        condition: service_healthy
    environment:
      REDIS_HOST: redis
      REDIS_PORT: 6379
```

### Environment Variables to Add

```env
# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_DB=0
REDIS_PASSWORD=  # Optional

# Queue Configuration
QUEUE_CONCURRENCY=2  # Adjust based on server capacity
```

## Database Schema

**No changes required.** The existing `GenerationJobModel` schema fully supports the new job tracking with `status`, `storeId`, `parsedBlueprint`, and `errorMessage` fields.

## Testing Checklist

### Backend Testing

- [ ] Install dependencies: `pnpm install` in `apps/api/`
- [ ] Run Redis locally
- [ ] Start API server: `pnpm dev`
- [ ] POST to `/v1/store/create-store-from-prompt` and verify 202 response
- [ ] Check job status with `/v1/store/generation/{jobId}/status`
- [ ] Verify job completes and store is created in database
- [ ] Test job failure scenario (bad prompt)
- [ ] Verify graceful shutdown

### Frontend Testing

- [ ] Update store creation UI to handle 202 Accepted
- [ ] Implement job status polling
- [ ] Add loading/progress indicator
- [ ] Test success path (wait for completion)
- [ ] Test error handling (display error message)
- [ ] Test timeout handling (too long to complete)

## Rollback Plan

If issues arise, you can:

1. **Revert to Synchronous** (Temporary):
   - Keep the current code
   - Change response status to 201
   - Return the store object instead of jobId
   - Remove worker startup from index.ts

2. **Full Rollback** (Immediate):
   ```bash
   git revert <commit-hash>
   ```

## Migration Timeline

1. **Phase 1 (Immediate):**
   - Merge backend changes
   - Deploy with Redis
   - Test asynchronous flow

2. **Phase 2 (24-48 hours):**
   - Update frontend to handle new response format
   - Test end-to-end flow
   - Monitor job queue and worker logs

3. **Phase 3 (Optional):**
   - Implement WebSocket for real-time updates
   - Add job cancellation support
   - Setup monitoring dashboard

## Support & Troubleshooting

See `BULLMQ_IMPLEMENTATION.md` for detailed troubleshooting and architectural documentation.
