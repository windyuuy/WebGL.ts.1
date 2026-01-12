declare namespace ogl {
    export enum glTextureStoreFormat {
        RGB,
        RGBA,

        R8,
        R16F,
        R32F,
        R8UI,
        RG8,
        RG16F,
        RG32F,
        RGUI,
        RGB8,
        SRGB8,
        RGB565,
        R11F_G11F_B10F,
        RGB9_E5,
        RGB16F,
        RGB32F,
        RGB8UI,
        RGBA8,
        SRGB_APLHA8,
        RGB5_A1,
        RGBA4444,
        RGBA16F,
        RGBA32F,
        RGBA8UI,
        COMPRESSED_R11_EAC,
        COMPRESSED_SIGNED_R11_EAC,
        COMPRESSED_RG11_EAC,
        COMPRESSED_SIGNED_RG11_EAC,
        COMPRESSED_RGB8_ETC2,
        COMPRESSED_RGBA8_ETC2_EAC,
        COMPRESSED_SRGB8_ETC2,
        COMPRESSED_SRGB8_ALPHA8_ETC2_EAC,
        COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2,
        COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2,
        COMPRESSED_RGB_S3TC_DXT1_EXT,
        COMPRESSED_RGBA_S3TC_DXT1_EXT,
        COMPRESSED_RGBA_S3TC_DXT3_EXT,
        COMPRESSED_RGBA_S3TC_DXT5_EXT,
    }

    export type GLint64 = number
    export type None = void

    export class SharedArrayBuffer {
        constructor(length: GLuint)
        readonly length: GLint
        readonly byteLenght: GLint
        slice(begin: GLint, end: GLint): SharedArrayBuffer
    }

    export class WebglSampler {

    }

    export class WebGLQuery {

    }

    export class WebGLSync { }

    // export class WebGLShaderPrecisionFormat {
    //     /**
    //      * The base 2 log of the absolute value of the minimum value that can be represented.
    //      */
    //     rangeMin: number
    //     /**
    //      * The base 2 log of the absolute value of the maximum value that can be represented.
    //      */
    //     rangeMax: number
    //     /**
    //      * The number of bits of precision that can be represented. For integer formats this value is always 0.
    //      */
    //     precision: number
    // }

    export class WebGLTransformFeedback { }

    export class WebGLVertexArrayObject { }

    export interface WebGLRC extends WebGLRenderingContext {
        sversion: string

        RGBA8: number
        RGB8: number

        /**
         * Float Depth Texture
         */
        DEPTH_COMPONENT32F: GLenum
        // WebGL 2.0 requires signed internalformat for glTexImage2D
        // DEPTH_COMPONENT16

        texStorage2D: (target: GLenum, levels: GLint, internalformat: glTextureStoreFormat, width: number, height: number) => void;

        /**
        * Specifies all levels of a three-dimensional texture or two-dimensional array texture.
        */
        texStorage3D(target: GLenum, levels: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth)

        /**
        * Specifies a three-dimensional texture image.
        */
        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, offset: GLintptr): void
        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, source: HTMLCanvasElement): void
        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, source: HTMLImageElement): void
        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, source: HTMLVideoElement): void
        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, source: ImageBitmap): void
        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, source: ImageData): void
        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, srcData?: ArrayBufferView): void
        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, srcData, srcOffset: ArrayBufferView): void

        /**
        * Specifies a sub-rectangle of the current 3D texture.
        */
        texSubImage3D(target: GLenum, level: GLint, xoffset: GLint, yoffset: GLint, zoffset: GLint, width: GLsizei, height: GLsizei, depth: GLsizei, format: GLenum, type: GLenum, srcData?: ArrayBufferView, srcOffset?: GLintptr): void
        texSubImage3D(target: GLenum, level: GLint, xoffset: GLint, yoffset: GLint, zoffset: GLint, width: GLsizei, height: GLsizei, depth: GLsizei, format: GLenum, type: GLenum, pixels?: ImageBitmap): void
        texSubImage3D(target: GLenum, level: GLint, xoffset: GLint, yoffset: GLint, zoffset: GLint, width: GLsizei, height: GLsizei, depth: GLsizei, format: GLenum, type: GLenum, pixels?: ImageData): void
        texSubImage3D(target: GLenum, level: GLint, xoffset: GLint, yoffset: GLint, zoffset: GLint, width: GLsizei, height: GLsizei, depth: GLsizei, format: GLenum, type: GLenum, pixels?: HTMLImageElement): void
        texSubImage3D(target: GLenum, level: GLint, xoffset: GLint, yoffset: GLint, zoffset: GLint, width: GLsizei, height: GLsizei, depth: GLsizei, format: GLenum, type: GLenum, pixels?: HTMLCanvasElement): void
        texSubImage3D(target: GLenum, level: GLint, xoffset: GLint, yoffset: GLint, zoffset: GLint, width: GLsizei, height: GLsizei, depth: GLsizei, format: GLenum, type: GLenum, pixels?: HTMLVideoElement): void
        texSubImage3D(target: GLenum, level: GLint, xoffset: GLint, yoffset: GLint, zoffset: GLint, width: GLsizei, height: GLsizei, depth: GLsizei, format: GLenum, type: GLenum, offset: GLintptr): void

        /**
        * Copies pixels from the current WebGLFramebuffer into an existing 3D texture sub-image.
        */
        copyTexSubImage3D(target: GLenum, level: GLint, xoffset: GLint, yoffset: GLint, zoffset: GLint, x: GLint, y: GLint, width: GLsizei, height: GLsizei): void

        /**
        * Specifies a three-dimensional texture image in a compressed format.
        */
        // WebGL 1:
        // void gl.compressedTexImage2D(target, level, internalformat, width, height, border, ArrayBufferView? pixels);

        // Additionally available in WebGL 2: 
        // read from buffer bound to gl.PIXEL_UNPACK_BUFFER
        compressedTexImage2D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, border, imageSize: GLsizei, offset: GLintptr): void
        compressedTexImage2D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, border, srcData: ArrayBufferView, srcOffset?: GLint, srcLengthOverride?: boolean): void
        // read from buffer bound to gl.PIXEL_UNPACK_BUFFER
        compressedTexImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, imageSize: GLsizei, offset: GLintptr): void
        compressedTexImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, srcData: ArrayBufferView, srcOffset?: GLsizeiptr, srcLengthOverride?: boolean): void

        /**
        * Specifies a three-dimensional sub-rectangle for a texture image in a compressed format.
        */
        // read from the buffer bound to gl.PIXEL_UNPACK_BUFFER 
        compressedTexSubImage3D(target: GLenum, level: GLint, xoffset: GLint, yoffset: GLint, zoffset: GLint, width: GLsizei, height: GLsizei, depth: GLsizei, format: GLenum, imageSize: GLsizei, offset: GLintptr): void
        compressedTexSubImage3D(target: GLenum, level: GLint, xoffset: GLint, yoffset: GLint, zoffset: GLint, width: GLsizei, height: GLsizei, depth: GLsizei, format: GLenum, srcData: ArrayBufferView, srcOffset?: GLintptr, srcLengthOverride?: boolean): void

        drawArraysInstanced(mode: number, first: number, count: number, primcount: number): void;
        drawElementsInstanced(mode: number, count: number, type: number, offset: number, primcount: number): void;
        /**
         * @param index: 对应于着色器中输入变量的location。
         * @param divisor: 表示顶点属性的更新频率，每隔多少个实例将重新设置实例的该属性，例如设置为1，那么每个实例的属性都不一样，设置为2则每两个实例相同，3则每三个实例改变属性。而该属性的属性数组大小将为(instance/divisor),instance为之前设置的渲染实例数（primCount），假设在多实例渲染中改变实例的颜色，设divisor为2，instance为100，颜色数组至少为100/2 = 50组rgba数据，才能保证每个实例都有自己的颜色值，不然将是黑漆漆的。最后如果divisor设置为0,将代表是非实例化，渲染的结果是，所有实例都是黑漆漆的，可能这个黑漆漆的结果也不是必然的，我猜想的是这时候着色器的输入变量vec4 color为默认的（0.0，0.0，0.0，1.0）并没有设置它的值，所以是黑色的。
         */
        vertexAttribDivisor(index: number, divisor: number): void;
        readonly VERTEX_ATTRIB_ARRAY_DIVISOR: number;

        /**
         * https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext/drawBuffers
         */
        drawBuffers(buffers: GLenum[]): void
        readonly COLOR_ATTACHMENT0_WEBGL: GLenum;
        readonly COLOR_ATTACHMENT10_WEBGL: GLenum;
        readonly COLOR_ATTACHMENT11_WEBGL: GLenum;
        readonly COLOR_ATTACHMENT12_WEBGL: GLenum;
        readonly COLOR_ATTACHMENT13_WEBGL: GLenum;
        readonly COLOR_ATTACHMENT14_WEBGL: GLenum;
        readonly COLOR_ATTACHMENT15_WEBGL: GLenum;
        readonly COLOR_ATTACHMENT1_WEBGL: GLenum;
        readonly COLOR_ATTACHMENT2_WEBGL: GLenum;
        readonly COLOR_ATTACHMENT3_WEBGL: GLenum;
        readonly COLOR_ATTACHMENT4_WEBGL: GLenum;
        readonly COLOR_ATTACHMENT5_WEBGL: GLenum;
        readonly COLOR_ATTACHMENT6_WEBGL: GLenum;
        readonly COLOR_ATTACHMENT7_WEBGL: GLenum;
        readonly COLOR_ATTACHMENT8_WEBGL: GLenum;
        readonly COLOR_ATTACHMENT9_WEBGL: GLenum;
        readonly DRAW_BUFFER0_WEBGL: GLenum;
        readonly DRAW_BUFFER10_WEBGL: GLenum;
        readonly DRAW_BUFFER11_WEBGL: GLenum;
        readonly DRAW_BUFFER12_WEBGL: GLenum;
        readonly DRAW_BUFFER13_WEBGL: GLenum;
        readonly DRAW_BUFFER14_WEBGL: GLenum;
        readonly DRAW_BUFFER15_WEBGL: GLenum;
        readonly DRAW_BUFFER1_WEBGL: GLenum;
        readonly DRAW_BUFFER2_WEBGL: GLenum;
        readonly DRAW_BUFFER3_WEBGL: GLenum;
        readonly DRAW_BUFFER4_WEBGL: GLenum;
        readonly DRAW_BUFFER5_WEBGL: GLenum;
        readonly DRAW_BUFFER6_WEBGL: GLenum;
        readonly DRAW_BUFFER7_WEBGL: GLenum;
        readonly DRAW_BUFFER8_WEBGL: GLenum;
        readonly DRAW_BUFFER9_WEBGL: GLenum;
        readonly MAX_COLOR_ATTACHMENTS_WEBGL: GLenum;
        readonly MAX_DRAW_BUFFERS_WEBGL: GLenum;

        // webgl 2.0
        readonly FRAMEBUFFER_ATTACHMENT_COLOR_ENCODING_EXT: number
        readonly FRAMEBUFFER_ATTACHMENT_ALPHA_SIZE: number
        readonly FRAMEBUFFER_ATTACHMENT_BLUE_SIZE: number
        readonly FRAMEBUFFER_ATTACHMENT_RED_SIZE: number
        readonly FRAMEBUFFER_ATTACHMENT_GREEN_SIZE: number
        readonly FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE: number
        readonly FRAMEBUFFER_ATTACHMENT_STENCIL_SIZE: number
        readonly FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE: number
        readonly FRAMEBUFFER_ATTACHMENT_TEXTURE_LAYER: number

        readonly RENDERBUFFER_SAMPLES: number

        compressedTexImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, imageSize: GLsizei, offset: GLintptr)
        compressedTexImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, srcData: ArrayBufferView, srcOffset?: GLint, srcLengthOverride?: GLint)
        compressedTexSubImage3D(target: GLenum, level: GLint, xoffset: GLint, yoffset: GLint, zoffset: GLint, width: GLsizei, height: GLsizei, depth: GLsizei, format: GLenum, imageSize: GLint, offset: GLint);
        compressedTexSubImage3D(target, level, xoffset, yoffset, zoffset, width, height, depth, format, srcData: ArrayBufferView, srcOffset?: GLint, srcLengthOverride?: GLint);

        readonly TEXTURE_MAX_ANISOTROPY_EXT: GLenum
        readonly TEXTURE_BASE_LEVEL: GLenum
        readonly TEXTURE_COMPARE_FUNC: GLenum
        readonly TEXTURE_COMPARE_MODE: GLenum
        readonly TEXTURE_IMMUTABLE_FORMAT: GLenum
        readonly TEXTURE_IMMUTABLE_LEVELS: GLenum
        readonly TEXTURE_MAX_LEVEL: GLenum
        readonly TEXTURE_MAX_LOD: GLenum
        readonly TEXTURE_MIN_LOD: GLenum
        readonly TEXTURE_WRAP_R: GLenum

        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, offset: GLintptr): void
        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, source: HTMLCanvasElement): void
        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, source: HTMLImageElement): void
        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, source: HTMLVideoElement): void
        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, source: ImageBitmap): void
        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, source: ImageData): void
        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, srcData?: ArrayBufferView): void
        texImage3D(target: GLenum, level: GLint, internalformat: GLenum, width: GLsizei, height: GLsizei, depth: GLsizei, border: GLint, format: GLenum, type: GLenum, srcData, srcOffset: ArrayBufferView): void

        readonly TRANSFORM_FEEDBACK_BUFFER_MODE: GLenum
        readonly TRANSFORM_FEEDBACK_VARYINGS: GLenum
        readonly ACTIVE_UNIFORM_BLOCKS: GLenum

        getFragDataLocation(program: WebGLProgram, name: string): GLint

        /**
         * https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL2RenderingContext/copyBufferSubData
         */
        copyBufferSubData(readTarget: GLenum, writeTarget: GLenum, readOffset: GLintptr, writeOffset: GLintptr, size: GLsizei): void
        getBufferSubData(target: GLenum, srcByteOffset: GLintptr, dstData: ArrayBufferView | SharedArrayBuffer, dstOffset?: GLuint, length?: GLuint): void
        bufferSubData(target: GLenum, offset: GLintptr, data: BufferSource): void
        bufferSubData(target: GLenum, dstByteOffset: GLintptr, srcData: ArrayBufferView, srcOffset: GLuint, length: GLuint): void
        readonly COPY_READ_BUFFER: GLenum
        readonly COPY_WRITE_BUFFER: GLenum
        readonly TRANSFORM_FEEDBACK_BUFFER: GLenum
        readonly UNIFORM_BUFFER: GLenum
        readonly PIXEL_PACK_BUFFER: GLenum
        readonly PIXEL_UNPACK_BUFFER: GLenum

        createSampler(): WebglSampler
        /**
         * https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL2RenderingContext/deleteSampler
         */
        deleteSampler(sampler: WebglSampler)
        bindSampler(unit: GLuint, sampler: WebglSampler)
        isSampler(sampler: WebglSampler)
        /**
         * https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL2RenderingContext/samplerParameter
         */
        samplerParameteri(sampler: WebglSampler, pname: GLenum, param: GLint)
        samplerParameterf(sampler: WebglSampler, pname: GLenum, param: GLfloat)
        /**
         * https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL2RenderingContext/getSamplerParameter
         */
        getSamplerParameter(sampler: WebglSampler, pname: GLenum): GLenum

        /**
         * 创建一个 WebGLSync 对象并插入到 GL 命令流中。
         */
        fenceSync(condition: GLenum, flags: GLbitfield): WebGLSync
        /**
         * Returns true if the passed object is a valid WebGLSync object.
         */
        isSync(sync: WebGLSync): boolean
        /**
         * 删除一个指定的 WebGLSync 对象。
         */
        deleteSync(sync: WebGLSync): None
        /**
         * Blocks and waits for a WebGLSync object to become signaled or a given timeout to be passed.
         */
        clientWaitSync(sync: WebGLSync, flags: GLbitfield, timeout: GLint64): GLenum
        /**
         * Returns immediately, but waits on the GL server until the given WebGLSync object is signaled.
         */
        waitSync(sync: WebGLSync, flags: GLbitfield, timeout: GLint64): None
        /**
         * 根据一个 WebGLSync 对象返回参数信息。
         */
        getSyncParameter(sync: WebGLSync, pname: GLenum): GLenum

        readonly OBJECT_TYPE: GLenum
        readonly SYNC_STATUS: GLenum
        readonly SYNC_CONDITION: GLenum
        readonly SYNC_FLAGS: GLenum
        readonly SYNC_FENCE: GLenum
        readonly SIGNALED: GLenum
        readonly UNSIGNALED: GLenum
        readonly SYNC_GPU_COMMANDS_COMPLETE: GLenum


        createQuery(): WebGLQuery
        deleteQuery(query: WebGLQuery)
        isQuery(query: WebGLQuery): boolean
        /**
         * https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL2RenderingContext/beginQuery
         * - target:
         *   - gl.ANY_SAMPLES_PASSED: Specifies an occlusion query: these queries detect whether an object is visible (whether the scoped drawing commands pass the depth test and if so, how many samples pass).
         *   - gl.ANY_SAMPLES_PASSED_CONSERVATIVE: 和以上一样， 但是是一个不精确和更快的版本。
         *   - gl.TRANSFORM_FEEDBACK_PRIMITIVES_WRITTEN: Number of primitives that are written to transform feedback buffers.
         */
        beginQuery(target: GLenum, query: WebGLQuery)
        endQuery(target: GLenum)
        /**
         * https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL2RenderingContext/getQuery
         * - pname must be gl.CURRENT_QUERY
         */
        getQuery(target: GLenum, pname: GLenum): WebGLQuery | null
        /**
         * https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL2RenderingContext/getQueryParameter
         * - pname
         *   - QUERY_RESULT -> gluint
         *   - QUERY_RESULT_AVAILABLE -> glboolean
         */
        getQueryParameter(target: GLenum, pname: GLenum): GLuint | GLboolean

        /**
         * Returns a GLuint containing the query result
         */
        readonly QUERY_RESULT: GLenum
        /**
         * Returns a GLboolean indicating whether or not a query result is available.
         */
        readonly QUERY_RESULT_AVAILABLE: GLenum
        /**
         * Specifies an occlusion query: these queries detect whether an object is visible (whether the scoped drawing commands pass the depth test and if so, how many samples pass).
         */
        readonly ANY_SAMPLES_PASSED: GLenum
        /**
         * Specifies an occlusion query: these queries detect whether an object is visible (whether the scoped drawing commands pass the depth test and if so, how many samples pass).
         * 和以上一样， 但是是一个不精确和更快的版本。
         */
        readonly ANY_SAMPLES_PASSED_CONSERVATIVE: GLenum
        /**
         * Number of primitives that are written to transform feedback buffers.
         */
        readonly TRANSFORM_FEEDBACK_PRIMITIVES_WRITTEN: GLenum

        // /**
        //  * - The WebGLRenderingContext.getShaderPrecisionFormat() method of the WebGL API returns a new WebGLShaderPrecisionFormat object describing the range and precision for the specified shader numeric format.
        //  * - Exceptions:
        //  *   - gl.INVALID_ENUM if the shader or precision types aren't recognized.
        //      - gl.INVALID_OPERATION if the shader compiler isn't supported.
        //  */
        // getShaderPrecisionFormat(
        //     /**
        //      * Either a gl.FRAGMENT_SHADER or a gl.VERTEX_SHADER.
        //      */
        //     shaderType: GLenum,
        //     /**
        //      * A precision type value. Either gl.LOW_FLOAT, gl.MEDIUM_FLOAT, gl.HIGH_FLOAT, gl.LOW_INT, gl.MEDIUM_INT, or gl.HIGH_INT.
        //      */
        //     precisionType: GLenum): WebGLShaderPrecisionFormat | null

        /**
         * https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext/createTransformFeedback
         */
        createTransformFeedback(): WebGLTransformFeedback
        deleteTransformFeedback(transformFeedback: WebGLTransformFeedback): void
        isTransformFeedback(transformFeedback: WebGLTransformFeedback): boolean
        /**
         * https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext/bindTransformFeedback
         */
        bindTransformFeedback(
            /**
             * A GLenum specifying the target (binding point). Must be gl.TRANSFORM_FEEDBACK.
             */
            target: GLenum, transformFeedback: WebGLTransformFeedback): void
        /**
         * https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext/beginTransformFeedback
         */
        beginTransformFeedback(primitiveMode: GLenum): void
        endTransformFeedback(): void
        pauseTransformFeedback(): void
        resumeTransformFeedback(): void
        /**
         * https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext/transformFeedbackVaryings
         */
        transformFeedbackVaryings(program: WebGLProgram, varyings: DOMStringList, bufferMode: GLenum): void
        /**
         * https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext/getTransformFeedbackVarying
         */
        getTransformFeedbackVarying(program: WebGLProgram, index: GLuint): WebGLActiveInfo

        readonly TRANSFORM_FEEDBACK: GLenum

        createVertexArray(): WebGLVertexArrayObject
        deleteVertexArray(vertexArray: WebGLVertexArrayObject): void
        isVertexArray(vertexArray: WebGLVertexArrayObject): boolean
        bindVertexArray(vertexArray: WebGLVertexArrayObject | null): void
    }

    export const extendFromWebgl1_2: (gl: WebGLRC) => void
    export const extendExtensions: (gl: WebGLRC) => void

    export const WebGLRC: WebGLRC
}
