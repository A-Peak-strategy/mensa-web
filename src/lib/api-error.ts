/**
 * Centralized API error handler with retry logic and consistent error formatting.
 */

export interface ApiError {
    message: string;
    code?: string;
    status?: number;
    details?: unknown;
}

export class ApiException extends Error {
    public readonly code?: string;
    public readonly status?: number;
    public readonly details?: unknown;

    constructor(error: ApiError) {
        super(error.message);
        this.name = 'ApiException';
        this.code = error.code;
        this.status = error.status;
        this.details = error.details;
    }
}

interface FetchOptions extends RequestInit {
    retries?: number;
    retryDelay?: number;
    timeout?: number;
}

const DEFAULT_TIMEOUT = 15000;
const DEFAULT_RETRIES = 2;
const DEFAULT_RETRY_DELAY = 1000;

/**
 * Fetch wrapper with automatic retry, timeout, and error handling.
 */
export async function apiFetch<T>(
    url: string,
    options: FetchOptions = {}
): Promise<T> {
    const {
        retries = DEFAULT_RETRIES,
        retryDelay = DEFAULT_RETRY_DELAY,
        timeout = DEFAULT_TIMEOUT,
        ...fetchOptions
    } = options;

    let lastError: Error | null = null;

    for (let attempt = 0; attempt <= retries; attempt++) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), timeout);

            const response = await fetch(url, {
                ...fetchOptions,
                signal: controller.signal,
            });

            clearTimeout(timeoutId);

            // Handle non-OK responses
            if (!response.ok) {
                const errorBody = await response.text();
                let parsedError: ApiError;

                try {
                    const json = JSON.parse(errorBody);
                    parsedError = {
                        message: json.message || json.error || `HTTP ${response.status}`,
                        code: json.code,
                        status: response.status,
                        details: json.details,
                    };
                } catch {
                    parsedError = {
                        message: errorBody || `HTTP ${response.status}`,
                        status: response.status,
                    };
                }

                throw new ApiException(parsedError);
            }

            // Parse JSON response
            const data = await response.json();

            // Handle API response format { status: boolean, data: T }
            if (typeof data === 'object' && 'status' in data) {
                if (!data.status) {
                    throw new ApiException({
                        message: data.error || data.message || 'Request failed',
                        code: data.code,
                    });
                }
                return data.data as T;
            }

            return data as T;
        } catch (error) {
            lastError = error as Error;

            // Don't retry on client errors (4xx) or abort
            if (error instanceof ApiException && error.status && error.status < 500) {
                throw error;
            }

            if ((error as Error).name === 'AbortError') {
                throw new ApiException({
                    message: 'Request timed out',
                    code: 'TIMEOUT',
                });
            }

            // Wait before retrying
            if (attempt < retries) {
                await new Promise((resolve) => setTimeout(resolve, retryDelay * (attempt + 1)));
            }
        }
    }

    throw lastError || new ApiException({ message: 'Request failed' });
}

/**
 * Helper to extract user-friendly error message.
 */
export function getErrorMessage(error: unknown): string {
    if (error instanceof ApiException) {
        return error.message;
    }
    if (error instanceof Error) {
        if (error.name === 'AbortError') return 'Request timed out';
        return error.message;
    }
    return 'An unexpected error occurred';
}

/**
 * Safely handle async operations with error callbacks.
 */
export async function safeAsync<T>(
    promise: Promise<T>,
    onError?: (error: ApiError) => void
): Promise<T | null> {
    try {
        return await promise;
    } catch (error) {
        const apiError: ApiError =
            error instanceof ApiException
                ? { message: error.message, code: error.code, status: error.status }
                : { message: getErrorMessage(error) };
        onError?.(apiError);
        return null;
    }
}
