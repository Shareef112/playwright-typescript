import { APIRequestContext } from "@playwright/test";

export type HttpMethod = 'GET' | 'POST' |'PUT'|'PATCH'|'DELETE'

export interface ApiResult<T = unknown>{
   status : number;
   ok: boolean;
   headers: Record<string,string>;
   body: T;
   durationMs:number;
} 

export interface SendOptions {
  data?: unknown;
  params?: Record<string, string | number | boolean>;
  headers?: Record<string, string>;
}

export abstract class BaseClient {
    constructor(protected readonly request: APIRequestContext) {}

    protected async send<T=unknown>(
        method:HttpMethod,
        url:string,
        opts: SendOptions = {},
    ):Promise<ApiResult<T>>{
        const start = Date.now();
        const response = await this.request.fetch(url,{
            method,
            data:opts.data as object | undefined,
            params: opts.params,
            headers:opts.headers,
            failOnStatusCode:false,
            maxRetries:2
        });
       
        const raw = await response.text();
        let body:unknown;
        try {
             const trimmed = raw.trim();
             body = trimmed ? JSON.parse(trimmed) : undefined;
        } catch {
              // Some endpoints return plain text; preserve it instead of discarding the response.
              body = raw;
              }

        const result: ApiResult<T> = {
          status: response.status(),
          ok: response.ok(),
          headers: response.headers(),
          body: body as T,
          durationMs: Date.now() - start,
    };

    return result;

    }
}