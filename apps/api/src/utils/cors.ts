import type { CorsOptions } from "cors";

const corsOption: CorsOptions = {
  origin(origin, callback) {
    if (process.env.NODE_ENV === "production") {
      // Allow only specific origins in production
      const allowedOrigins = process.env.CORS_ORIGIN!.split(",") || [];
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    } else {
      // Allow all origins in development
      callback(null, true);
    }
  },
  credentials: true,
};

export { corsOption };
