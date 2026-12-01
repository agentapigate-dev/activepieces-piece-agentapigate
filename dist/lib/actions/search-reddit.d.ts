export declare const searchRedditAction: {
    name: string;
    displayName: string;
    description: string;
    props: {
        query: import("@activepieces/pieces-framework").PropDef<string>;
        sort: import("@activepieces/pieces-framework").PropDef<string | undefined>;
        limit: import("@activepieces/pieces-framework").PropDef<number | undefined>;
        format: import("@activepieces/pieces-framework").PropDef<string | undefined>;
    };
    run: (context: {
        auth: string;
        propsValue: import("@activepieces/pieces-framework").PropsValueMap<{
            query: import("@activepieces/pieces-framework").PropDef<string>;
            sort: import("@activepieces/pieces-framework").PropDef<string | undefined>;
            limit: import("@activepieces/pieces-framework").PropDef<number | undefined>;
            format: import("@activepieces/pieces-framework").PropDef<string | undefined>;
        }>;
    }) => Promise<unknown>;
};
