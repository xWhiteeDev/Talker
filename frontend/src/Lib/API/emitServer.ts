import type {EmitResponse, TAPIMethod} from "../../Types/lib/lib";
import {EmitError} from "../Error/EmitError";






async function readErrorMessage(res: Response): Promise<string> {
    try {
        const body: unknown = await res.json();
        if (typeof body === 'string') return body;
        if (typeof body === 'object' && body !== null) {
            const b = body as Record<string, unknown>;
            if (typeof b['error'] === 'string') return b['error'];
            if (typeof b['message'] === 'string') return b['message'];
        }
    } catch { }
    return res.statusText || 'Server error, try again later';
}

export function buildUrl(targetUrl: string, query?: Record<string, string | number | boolean | null | undefined>): string {
    const urlSearchParams = new URLSearchParams();

    if (query) {
        for (const [key, value] of Object.entries(query)) {
            if (value === null || value === undefined) continue;
            urlSearchParams.set(key, String(value));
        }
    }

    const queryString = urlSearchParams.toString();
    return queryString ? `${targetUrl}?${queryString}` : targetUrl;
}

export interface EmitServerOptions {
    query?: Record<string, any>;
    data?: unknown;
    signal?: AbortSignal;
}

async function emitServer<T>(url: string, method: TAPIMethod, options?: EmitServerOptions): Promise<EmitResponse<T>> {
    let pathUrl = url;

    if (options && options.query && method === 'GET') {
        const newURL = buildUrl(url, options.query);
        if (!newURL) {
            throw new Error('Failed to build URL for GET');
        }
        pathUrl = newURL;
    }

    const hasBody = options !== undefined && options.data && method !== 'GET';
    console.log(pathUrl)
    const result = await fetch(import.meta.env.VITE_SERVER_ENDPOINT + pathUrl, {
        method,
        credentials: 'include',
        signal: options?.signal,
        headers: hasBody ? {'Content-Type': 'application/json'} : undefined,
        body: hasBody ? JSON.stringify(options.data) : undefined,
    });

    if (!result.ok) {
        throw new EmitError(result.status, await readErrorMessage(result));
    }

    return (await result.json()) as EmitResponse<T>;
}
export default emitServer;