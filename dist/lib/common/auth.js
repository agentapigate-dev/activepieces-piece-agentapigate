"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agentapigateAuth = void 0;
const pieces_framework_1 = require("@activepieces/pieces-framework");
const pieces_common_1 = require("@activepieces/pieces-common");
const client_1 = require("./client");
exports.agentapigateAuth = pieces_framework_1.PieceAuth.SecretText({
    displayName: 'API Key',
    description: 'Enter your AgentAPIGate API key (`aag_live_...` or scoped `aag_agent_...`) from https://agentapigate.ai.',
    required: true,
    validate: async ({ auth }) => {
        const trimmed = (auth || '').trim();
        if (!trimmed) {
            return {
                valid: false,
                error: 'API Key is required.',
            };
        }
        try {
            await pieces_common_1.httpClient.sendRequest({
                method: pieces_common_1.HttpMethod.GET,
                url: `${client_1.AGENTAPIGATE_BASE_URL}/v1/balance`,
                authentication: {
                    type: pieces_common_1.AuthenticationType.BEARER_TOKEN,
                    token: trimmed,
                },
                headers: {
                    Accept: 'application/json',
                    'X-Client-Source': client_1.AGENTAPIGATE_CLIENT_SOURCE,
                },
            });
            return { valid: true };
        }
        catch (err) {
            return {
                valid: false,
                error: err instanceof Error
                    ? `Failed to validate AgentAPIGate API key: ${err.message}`
                    : 'Invalid AgentAPIGate API key.',
            };
        }
    },
});
