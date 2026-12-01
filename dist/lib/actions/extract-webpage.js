"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractWebpageAction = void 0;
const pieces_framework_1 = require("@activepieces/pieces-framework");
const auth_1 = require("../common/auth");
const client_1 = require("../common/client");
exports.extractWebpageAction = (0, pieces_framework_1.createAction)({
    auth: auth_1.agentapigateAuth,
    name: 'extract_webpage',
    displayName: 'Extract Webpage Markdown',
    description: 'Convert any public webpage URL or PDF document into clean LLM-ready Markdown.',
    props: {
        url: pieces_framework_1.Property.ShortText({
            displayName: 'URL',
            description: 'Public webpage (https://...) or PDF URL to extract.',
            required: true,
        }),
        includeLinks: pieces_framework_1.Property.Checkbox({
            displayName: 'Include Outbound Links',
            description: 'Include extracted outbound hyperlinks array.',
            required: false,
            defaultValue: true,
        }),
        format: pieces_framework_1.Property.StaticDropdown({
            displayName: 'Response Format',
            description: 'Token-optimized output format.',
            required: false,
            defaultValue: 'md',
            options: {
                disabled: false,
                options: [
                    { label: 'LLM Markdown (-85% tokens)', value: 'md' },
                    { label: 'Compact JSON (-75% tokens)', value: 'compact' },
                    { label: 'Canonical JSON', value: 'json' },
                ],
            },
        }),
    },
    async run(context) {
        return (0, client_1.agentapigateGet)({
            apiKey: context.auth,
            path: '/v1/web/extract/markdown',
            queryParams: {
                url: context.propsValue.url,
                include_links: context.propsValue.includeLinks ?? true,
                format: context.propsValue.format ?? 'md',
            },
        });
    },
});
