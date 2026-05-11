export interface GenerationJobResponse {
    jobId: string;
    status: "pending" | "running" | "completed" | "failed";
    storeId: string | null;
    prompt: string;
    errorMessage: string | null;
}