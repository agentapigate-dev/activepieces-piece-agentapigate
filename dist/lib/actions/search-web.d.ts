export declare const searchWebAction: {
    name: string;
    displayName: string;
    description: string;
    props: {
        query: import("@activepieces/pieces-framework").PropDef<string>;
        limit: import("@activepieces/pieces-framework").PropDef<number | undefined>;
        gl: import("@activepieces/pieces-framework").PropDef<string | undefined>;
        hl: import("@activepieces/pieces-framework").PropDef<string | undefined>;
        format: import("@activepieces/pieces-framework").PropDef<string | undefined>;
    };
    run: (context: {
        auth: string;
        propsValue: import("@activepieces/pieces-framework").PropsValueMap<{
            query: import("@activepieces/pieces-framework").PropDef<string>;
            limit: import("@activepieces/pieces-framework").PropDef<number | undefined>;
            gl: import("@activepieces/pieces-framework").PropDef<string | undefined>;
            hl: import("@activepieces/pieces-framework").PropDef<string | undefined>;
            format: import("@activepieces/pieces-framework").PropDef<string | undefined>;
        }>;
    }) => Promise<unknown>;
};
