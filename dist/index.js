"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agentapigate = void 0;
const pieces_common_1 = require("@activepieces/pieces-common");
const pieces_framework_1 = require("@activepieces/pieces-framework");
const shared_1 = require("@activepieces/shared");
const enrich_company_1 = require("./lib/actions/enrich-company");
const extract_webpage_1 = require("./lib/actions/extract-webpage");
const search_reddit_1 = require("./lib/actions/search-reddit");
const search_web_1 = require("./lib/actions/search-web");
const auth_1 = require("./lib/common/auth");
const client_1 = require("./lib/common/client");
exports.agentapigate = (0, pieces_framework_1.createPiece)({
    displayName: 'AgentAPIGate',
    description: 'Unified real-time web search, clean Markdown extraction, Reddit, B2B company enrichment, jobs, and SEC EDGAR APIs for AI agents and workflows.',
    auth: auth_1.agentapigateAuth,
    minimumSupportedRelease: '0.30.0',
    logoUrl: 'https://agentapigate.ai/icon.svg',
    categories: [shared_1.PieceCategory.ARTIFICIAL_INTELLIGENCE, shared_1.PieceCategory.DEVELOPER_TOOLS],
    authors: ['agentapigate-dev'],
    actions: [
        search_web_1.searchWebAction,
        extract_webpage_1.extractWebpageAction,
        search_reddit_1.searchRedditAction,
        enrich_company_1.enrichCompanyAction,
        (0, pieces_common_1.createCustomApiCallAction)({
            baseUrl: () => `${client_1.AGENTAPIGATE_BASE_URL}/v1`,
            auth: auth_1.agentapigateAuth,
            authMapping: async (auth) => ({
                Authorization: `Bearer ${String(auth).trim()}`,
                'X-Client-Source': client_1.AGENTAPIGATE_CLIENT_SOURCE,
            }),
        }),
    ],
    triggers: [],
});
