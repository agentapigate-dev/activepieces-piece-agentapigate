"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.enrichCompanyAction = void 0;
const pieces_framework_1 = require("@activepieces/pieces-framework");
const auth_1 = require("../common/auth");
const client_1 = require("../common/client");
exports.enrichCompanyAction = (0, pieces_framework_1.createAction)({
    auth: auth_1.agentapigateAuth,
    name: 'enrich_company',
    displayName: 'Enrich Company Profile',
    description: 'Enrich company venture profile or website contacts & tech stack by corporate domain.',
    props: {
        domain: pieces_framework_1.Property.ShortText({
            displayName: 'Company Domain',
            description: 'Corporate root domain or homepage URL (e.g. stripe.com, linear.app).',
            required: true,
        }),
        enrichmentSource: pieces_framework_1.Property.StaticDropdown({
            displayName: 'Enrichment Source',
            description: 'Dataset used to enrich the company domain.',
            required: false,
            defaultValue: 'crunchbaseDomain',
            options: {
                disabled: false,
                options: [
                    {
                        label: 'Crunchbase Venture Profile by Domain',
                        value: 'crunchbaseDomain',
                    },
                    {
                        label: 'Website Contacts & Tech Stack',
                        value: 'contactsAndTech',
                    },
                ],
            },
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
        const path = context.propsValue.enrichmentSource === 'contactsAndTech'
            ? '/v1/b2b/website/contacts_and_tech'
            : '/v1/b2b/crunchbase/company_by_domain';
        return (0, client_1.agentapigateGet)({
            apiKey: context.auth,
            path,
            queryParams: {
                domain: context.propsValue.domain,
                format: context.propsValue.format ?? 'compact',
            },
        });
    },
});
