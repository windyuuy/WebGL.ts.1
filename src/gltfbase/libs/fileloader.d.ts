declare namespace gltf_loader_ts {
    export type ProgressCallback = (xhr: XMLHttpRequest) => void;
    export type XMLHttpRequestResponse = any;
    export class FileLoader {
        manager: LoadingManager;
        path: string | undefined;
        responseType: XMLHttpRequestResponseType;
        withCredentials: boolean;
        mimeType: string;
        requestHeaders: {
            [k: string]: string;
        };
        private runningRequests;
        constructor(manager: LoadingManager);
        load(url: string, onProgress?: ProgressCallback): Promise<XMLHttpRequestResponse>;
        setRequestHeader(key: string, value: string): this;
    }
}
