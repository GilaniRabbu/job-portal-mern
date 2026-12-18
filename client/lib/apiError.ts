interface ApiErrorData {
  message?: unknown;
  errorMessages?: { message?: unknown }[];
}

// Extract a readable message from RTK Query and server error shapes.
export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (!error || typeof error !== "object") {
    return fallback;
  }

  const err = error as {
    data?: unknown;
    message?: unknown;
    status?: unknown;
  };

  if (typeof err.data === "string" && err.data.trim()) {
    return err.data;
  }

  if (err.data && typeof err.data === "object") {
    const data = err.data as ApiErrorData;

    if (typeof data.message === "string" && data.message.trim()) {
      return data.message;
    }

    if (Array.isArray(data.errorMessages)) {
      const messages = data.errorMessages
        .map((entry) => entry?.message)
        .filter(
          (message): message is string =>
            typeof message === "string" && message.trim().length > 0
        );

      if (messages.length > 0) {
        return messages.join(". ");
      }
    }
  }

  if (err.status === "FETCH_ERROR") {
    return "Cannot reach the server. Check your connection and try again.";
  }

  if (typeof err.message === "string" && err.message.trim()) {
    return err.message;
  }

  return fallback;
}
