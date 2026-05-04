import { isRedirectError } from "next/dist/client/components/redirect-error";
import { ApiError } from "./request";

type Options<T> = {
  actionFn: () => Promise<T>;
};

const executeActions = async <T>({ actionFn }: Options<T>): Promise<T> => {
  try {
    return await actionFn();
  } catch (error) {
    console.log("Error executing action", error);
    if (isRedirectError(error)) {
      console.error("Redirect Error", error);
      throw error;
    }
    if (error instanceof ApiError) {
      throw new Error(
        error.message || "An error occurred while executing the action.",
      );
    }
    throw new Error("An unexpected error occurred while executing the action.");
  }
};

export { executeActions };
