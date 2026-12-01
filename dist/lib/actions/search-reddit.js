"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchRedditAction = void 0;
const pieces_framework_1 = require("@activepieces/pieces-framework");
const auth_1 = require("../common/auth");
const client_1 = require("../common/client");
exports.searchRedditAction = (0, pieces_framework_1.createAction)({
    auth: auth_1.agentapigateAuth,
    name: 'search_reddit',
    displayName: 'Search Reddit Posts',
    description: 'Search global Reddit discussions by keyword and sort mode.',
    props: {
        query: pieces_framework_1.Property.ShortText({
            displayName: 'Query',
            description: 'Keyword query across Reddit posts.',
            required: true,
        }),
        sort: pieces_framework_1.Property.StaticDropdown({
            displayName: 'Sort',
            description: 'Sort order for Reddit posts.',
            required: false,
            defaultValue: 'relevance',
            options: {
                disabled: false,
                options: [
                    { label: 'Relevance', value: 'relevance' },
                    { label: 'New', value: 'new' },
                    { label: 'Top', value: 'top' },
                ],
            },
        }),
        limit: pieces_framework_1.Property.Number({
            displayName: 'Limit',
            description: 'Max Reddit posts to return (1-50).',
            required: false,
            defaultValue: 10,
        }),
        format: pieces_framework_1.Property.StaticDropdown({
            displayName: 'Response Format',
            description: 'Token-optimized output format.',
            required: false,
            defaultValue: 'compact',
            options: {
                disabled: false,
                options: [
                    { label: 'Compact JSON (-75% tokens)', value: 'compact' },
                    { label: 'Canonical JSON', value: 'json' },
                    { label: 'LLM Markdown (-85% tokens)', value: 'md' },
                ],
            },
        }),
    },
    async run(context) {
        return (0, client_1.agentapigateGet)({
            apiKey: context.auth,
            path: '/v1/reddit/search/posts',
            queryParams: {
                query: context.propsValue.query,
                sort: context.propsValue.sort ?? 'relevance',
                limit: context.propsValue.limit ?? 10,
                format: context.propsValue.format ?? 'compact',
            },
        });
    },
});
