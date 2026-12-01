export declare const extractWebpageAction: {
    name: string;
    displayName: string;
    description: string;
    props: {
        url: import("@activepieces/pieces-framework").PropDef<string>;
        includeLinks: import("@activepieces/pieces-framework").PropDef<boolean | undefined>;
        format: import("@activepieces/pieces-framework").PropDef<string | undefined>;
    };
    run: (context: {
        auth: string;
        propsValue: import("@activepieces/pieces-framework").PropsValueMap<{
            url: import("@activepieces/pieces-framework").PropDef<string>;
            includeLinks: import("@activepieces/pieces-framework").PropDef<boolean | undefined>;
            format: import("@activepieces/pieces-framework").PropDef<string | undefined>;
        }>;
    }) => Promise<unknown>;
};
