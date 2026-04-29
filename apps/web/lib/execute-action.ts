import { isRedirectError } from "next/dist/client/components/redirect-error";

type Options<T> = {
  actionFn: () => Promise<T>;
};

const executeActions = async <T>({ actionFn }: Options<T>): Promise<T> => {
  try {
    return await actionFn();
  } catch (error) {
    if (isRedirectError(error)) {
      console.error("Redirect Error", error);
      throw error;
    }
    console.error("Error executing action", error);
    throw new Error("An error occurred while executing the action.");
  }
};

export { executeActions };
