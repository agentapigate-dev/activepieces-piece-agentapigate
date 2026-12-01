"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AGENTAPIGATE_CLIENT_SOURCE = exports.AGENTAPIGATE_BASE_URL = void 0;
exports.agentapigateGet = agentapigateGet;
const pieces_common_1 = require("@activepieces/pieces-common");
exports.AGENTAPIGATE_BASE_URL = 'https://api.agentapigate.ai';
exports.AGENTAPIGATE_CLIENT_SOURCE = 'activepieces';
async function agentapigateGet(params) {
    const cleanQuery = {};
    if (params.queryParams) {
        for (const [k, v] of Object.entries(params.queryParams)) {
            if (v !== undefined && v !== '') {
                cleanQuery[k] = String(v);
            }
        }
    }
    const response = await pieces_common_1.httpClient.sendRequest({
        method: pieces_common_1.HttpMethod.GET,
        url: `${exports.AGENTAPIGATE_BASE_URL}${params.path}`,
        queryParams: cleanQuery,
        authentication: {
            type: pieces_common_1.AuthenticationType.BEARER_TOKEN,
            token: params.apiKey.trim(),
        },
        headers: {
            Accept: 'application/json',
            'X-Client-Source': exports.AGENTAPIGATE_CLIENT_SOURCE,
        },
    });
    return response.body;
}
