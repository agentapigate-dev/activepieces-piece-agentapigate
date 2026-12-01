export declare const enrichCompanyAction: {
    name: string;
    displayName: string;
    description: string;
    props: {
        domain: import("@activepieces/pieces-framework").PropDef<string>;
        enrichmentSource: import("@activepieces/pieces-framework").PropDef<string | undefined>;
        format: import("@activepieces/pieces-framework").PropDef<string | undefined>;
    };
    run: (context: {
        auth: string;
        propsValue: import("@activepieces/pieces-framework").PropsValueMap<{
            domain: import("@activepieces/pieces-framework").PropDef<string>;
            enrichmentSource: import("@activepieces/pieces-framework").PropDef<string | undefined>;
            format: import("@activepieces/pieces-framework").PropDef<string | undefined>;
        }>;
    }) => Promise<unknown>;
};
