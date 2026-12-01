export declare const AGENTAPIGATE_BASE_URL = "https://api.agentapigate.ai";
export declare const AGENTAPIGATE_CLIENT_SOURCE = "activepieces";
export declare function agentapigateGet<T = unknown>(params: {
    apiKey: string;
    path: string;
    queryParams?: Record<string, string | number | boolean | undefined>;
}): Promise<T>;
