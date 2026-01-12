declare namespace gltf_loader_ts {
    export const BINARY_HEADER_MAGIC = "glTF";
    export class GLTFBinaryData {
        json: string;
        binaryChunk: Uint8Array;
        constructor(data: ArrayBuffer);
    }
}
