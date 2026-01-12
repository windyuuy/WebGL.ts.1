namespace ogl {

	type AttachmentSlot = {
		"depth": GLenum,
		"stencil": GLenum,
		"depth&stencil": GLenum,
		"color0": GLenum,
		"color1": GLenum,
		"color2": GLenum,
		"color3": GLenum,
		"color4": GLenum,
		"color5": GLenum,
		"color6": GLenum,
		"color7": GLenum,
		"color8": GLenum,
		"color9": GLenum,
		"color10": GLenum,
		"color11": GLenum,
		"color12": GLenum,
		"color13": GLenum,
		"color14": GLenum,
		"color15": GLenum,
	}

	const AttachmentSlot: AttachmentSlot = {
		"depth": WebGLRC.DEPTH_ATTACHMENT,
		"stencil": WebGLRC.STENCIL_ATTACHMENT,
		"depth&stencil": WebGLRC.DEPTH_STENCIL_ATTACHMENT,
		"color0": WebGLRC.COLOR_ATTACHMENT0,
		"color1": WebGLRC['COLOR_ATTACHMENT1'],
		"color2": WebGLRC['COLOR_ATTACHMENT2'],
		"color3": WebGLRC['COLOR_ATTACHMENT3'],
		"color4": WebGLRC['COLOR_ATTACHMENT4'],
		"color5": WebGLRC['COLOR_ATTACHMENT5'],
		"color6": WebGLRC['COLOR_ATTACHMENT6'],
		"color7": WebGLRC['COLOR_ATTACHMENT7'],
		"color8": WebGLRC['COLOR_ATTACHMENT8'],
		"color9": WebGLRC['COLOR_ATTACHMENT9'],
		"color10": WebGLRC['COLOR_ATTACHMENT10'],
		"color11": WebGLRC['COLOR_ATTACHMENT11'],
		"color12": WebGLRC['COLOR_ATTACHMENT12'],
		"color13": WebGLRC['COLOR_ATTACHMENT13'],
		"color14": WebGLRC['COLOR_ATTACHMENT14'],
		"color15": WebGLRC['COLOR_ATTACHMENT15'],
	}

	/**
	 * gl.FRAMEBUFFER_COMPLETE: The framebuffer is ready to display.
	 * gl.FRAMEBUFFER_INCOMPLETE_ATTACHMENT: The attachment types are mismatched or not all framebuffer attachment points are framebuffer attachment complete.
	 * gl.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT: There is no attachment.
	 * gl.FRAMEBUFFER_INCOMPLETE_DIMENSIONS: Height and width of the attachment are not the same.
	 * gl.FRAMEBUFFER_UNSUPPORTED: The format of the attachment is not supported or if depth and stencil attachments are not the same renderbuffer.
	 * When using a WebGL 2 context, the following values can be returned additionally:
	 * gl.FRAMEBUFFER_INCOMPLETE_MULTISAMPLE: The values of gl.RENDERBUFFER_SAMPLES are different among attached renderbuffers, or are non-zero if the attached images are a mix of renderbuffers and textures.
	 */
	export enum FrameBufferStatus {
		complete = WebGLRC.FRAMEBUFFER_COMPLETE,
		incomplete_attachment = WebGLRC.FRAMEBUFFER_INCOMPLETE_ATTACHMENT,
		incomplete_missing_attachment = WebGLRC.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT,
		incomplete_dimensions = WebGLRC.FRAMEBUFFER_INCOMPLETE_DIMENSIONS,
		unsupported = WebGLRC.FRAMEBUFFER_UNSUPPORTED,
		incomplete_multisample = WebGLRC['FRAMEBUFFER_INCOMPLETE_MULTISAMPLE'],
	}

	export class FrameBufferTextureLevel {
		protected _host: FrameBuffer
		protected _slot: keyof AttachmentSlot
		protected _level: number = 0
		constructor(host: FrameBuffer, slot: keyof AttachmentSlot, level: number) {
			this._host = host
			this._slot = slot
			this._level = level
		}

		set port(attachment: WebGLTexture | AbstractTexture) {
			const host = this._host
			host.setAttachment(this._slot, attachment, { level: this._level })
		}
	}

	export const CubeMapFace = {
		[WebGLRC.TEXTURE_CUBE_MAP_NEGATIVE_X]: '-x',
		[WebGLRC.TEXTURE_CUBE_MAP_NEGATIVE_Y]: '-y',
		[WebGLRC.TEXTURE_CUBE_MAP_NEGATIVE_Z]: '-z',
		[WebGLRC.TEXTURE_CUBE_MAP_POSITIVE_X]: '+x',
		[WebGLRC.TEXTURE_CUBE_MAP_POSITIVE_Y]: '+y',
		[WebGLRC.TEXTURE_CUBE_MAP_POSITIVE_Z]: '+z',

		'-x': [WebGLRC.TEXTURE_CUBE_MAP_NEGATIVE_X],
		'-y': [WebGLRC.TEXTURE_CUBE_MAP_NEGATIVE_Y],
		'-z': [WebGLRC.TEXTURE_CUBE_MAP_NEGATIVE_Z],
		'+x': [WebGLRC.TEXTURE_CUBE_MAP_POSITIVE_X],
		'+y': [WebGLRC.TEXTURE_CUBE_MAP_POSITIVE_Y],
		'+z': [WebGLRC.TEXTURE_CUBE_MAP_POSITIVE_Z],
	}
	export interface CubeMapFaceNames {
		'-x': GLenum
		'-y': GLenum
		'-z': GLenum
		'+x': GLenum
		'+y': GLenum
		'+z': GLenum
	}

	export class FrameBufferAttachment {
		protected _host: FrameBuffer
		protected _slot: keyof AttachmentSlot
		constructor(host: FrameBuffer, slot: keyof AttachmentSlot) {
			this._host = host
			this._slot = slot
		}
		texture(level: number) {
			return new FrameBufferTextureLevel(this._host, this._slot, level)
		}
		set port(attachment: RenderBuffer | WebGLRenderbuffer) {
			const host = this._host
			host.setAttachment(this._slot, attachment)
		}

		get attachment() {
			return this._host.attachments[this._slot]
		}

		get objType() {
			return this._host.getAttachmentParameter(this._slot, WebGLRC.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE)
		}

		get name() {
			return this._host.getAttachmentParameter(this._slot, WebGLRC.FRAMEBUFFER_ATTACHMENT_OBJECT_NAME)
		}

		get level() {
			return this._host.getAttachmentParameter(this._slot, WebGLRC.FRAMEBUFFER_ATTACHMENT_TEXTURE_LEVEL)
		}

		get cubeMapFace(): keyof CubeMapFaceNames {
			return <any>CubeMapFace[this._host.getAttachmentParameter(this._slot, WebGLRC.FRAMEBUFFER_ATTACHMENT_TEXTURE_CUBE_MAP_FACE)]
		}

		/**
		 *  A GLenum indicating the encoding of components of the specified attachment. Either gl.LINEAR or gl.SRGB.
		 */
		get colorEncoding() {
			return this._host.getAttachmentParameter(this._slot, WebGLRC.FRAMEBUFFER_ATTACHMENT_COLOR_ENCODING_EXT)
		}

		get alphaSize() {
			return this._host.getAttachmentParameter(this._slot, WebGLRC.FRAMEBUFFER_ATTACHMENT_ALPHA_SIZE)
		}

		get blueSize() {
			return this._host.getAttachmentParameter(this._slot, WebGLRC.FRAMEBUFFER_ATTACHMENT_BLUE_SIZE)
		}

		get redSize() {
			return this._host.getAttachmentParameter(this._slot, WebGLRC.FRAMEBUFFER_ATTACHMENT_RED_SIZE)
		}

		get greenSize() {
			return this._host.getAttachmentParameter(this._slot, WebGLRC.FRAMEBUFFER_ATTACHMENT_GREEN_SIZE)
		}

		get depthSize() {
			return this._host.getAttachmentParameter(this._slot, WebGLRC.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE)
		}

		get stencilSize() {
			return this._host.getAttachmentParameter(this._slot, WebGLRC.FRAMEBUFFER_ATTACHMENT_STENCIL_SIZE)
		}

		/**
		 * A GLenum indicating the format of the components of the specified attachment. Either gl.FLOAT, gl.INT, gl.UNSIGNED_INT, gl.SIGNED_NORMALIZED, or gl.UNSIGNED_NORMALIZED.
		 */
		get componentType() {
			return this._host.getAttachmentParameter(this._slot, WebGLRC.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)
		}

		/**
		 * 	 A GLint indicating the number of the texture layer which contains the attached image.
		 */
		get textureLayer() {
			return this._host.getAttachmentParameter(this._slot, WebGLRC.FRAMEBUFFER_ATTACHMENT_TEXTURE_LAYER)
		}
	}

	type FrameBufferAttachmentTypes = WebGLTexture | AbstractTexture | RenderBuffer | WebGLRenderbuffer

	export class FrameBuffer {
		protected _gl: WebGLRC
		protected _frameBuffer: WebGLFramebuffer
		get frameBuffer() {
			return this._frameBuffer
		}

		constructor(gl: WebGLRC) {
			this._gl = gl
			this._frameBuffer = assert(gl.createFramebuffer()!, 'create frame buffer failed')
		}

		protected _inUse: boolean = false
		get inUse(): boolean {
			return this._inUse
		}

		use() {
			const gl = this._gl
			gl.bindFramebuffer(gl.FRAMEBUFFER, assert(this._frameBuffer))
			this._inUse = true
		}

		unuse() {
			const gl = this._gl
			gl.bindFramebuffer(gl.FRAMEBUFFER, null)
			this._inUse = false
		}

		/**
		 * depth attachment
		 */
		depth = new FrameBufferAttachment(this, "depth")
		/**
		 * stencil attachment
		 */
		stencil = new FrameBufferAttachment(this, "stencil")
		/**
		 * depth and stencil attachment
		 * - 可以将深度缓冲和模板缓冲附加为一个单独的纹理。纹理的每32位数值将包含24位的深度信息和8位的模板信息。要将深度和模板缓冲附加为一个纹理的话，我们使用GL_DEPTH_STENCIL_ATTACHMENT类型，并配置纹理的格式，让它包含合并的深度和模板值。
		 */
		depthAndStencil = new FrameBufferAttachment(this, "depth&stencil")
		protected colorAttachments: FrameBufferAttachment[] = []
		/**
		 * color0 attachment
		 */
		color0 = new FrameBufferAttachment(this, "color0")
		/**
		 * get colorX attachment
		 */
		getColorAtt(index: number) {
			if (!this.colorAttachments[index]) {
				this.colorAttachments[index] = new FrameBufferAttachment(this, <any>"color" + index)
			}
			return this.colorAttachments[index]
		}

		attachments: { [key: string]: FrameBufferAttachmentTypes } = {}

		/**
		 * 设置帧缓存对象附件
		 * - 最多的颜色附加点可以通过查询 GL_MAX_COLOR_ATTACHMENTS 变量获取
		 * @param slot 附件类型, 可以是 颜色缓存(可多组) | 深度缓存 | 模板缓存
		 * @param attachment 缓存附件, 可以是 Texture | RenderBuffer
		 * @param {level} 
		 */
		setAttachment(slot: keyof AttachmentSlot, attachment: FrameBufferAttachmentTypes, { level }: { level: number } = { level: 0, }) {
			const gl = this._gl
			this.use()
			if (attachment instanceof WebGLTexture) {
				gl.framebufferTexture2D(gl.FRAMEBUFFER, AttachmentSlot[slot], gl.TEXTURE_2D, attachment, level)
			} else if (attachment instanceof AbstractTexture) {
				gl.framebufferTexture2D(gl.FRAMEBUFFER, AttachmentSlot[slot], gl.TEXTURE_2D, attachment.texture, level)
			} else if (attachment instanceof WebGLRenderbuffer) {
				gl.framebufferRenderbuffer(gl.FRAMEBUFFER, AttachmentSlot[slot], gl.RENDERBUFFER, attachment)
			} else if (attachment instanceof RenderBuffer) {
				gl.framebufferRenderbuffer(gl.FRAMEBUFFER, AttachmentSlot[slot], gl.RENDERBUFFER, attachment.renderBuffer)
			} else {
				throw new Error("invalid attachment type")
			}
		}

		release() {
			const gl = this._gl
			gl.deleteFramebuffer(this._frameBuffer)
			delete (this as any)._frameBuffer
		}

		get status(): FrameBufferStatus {
			const gl = this._gl
			return gl.checkFramebufferStatus(gl.FRAMEBUFFER)
		}

		/**
		 * framebuffer是否完整
		 * - 一个完整的FBO需要满足以下条件(来自FrameBufffer):
		 * 	- 至少附加一个缓冲区(颜色、深度或者模板)
		 * 	- 至少有一个颜色附加
		 * 	- 所有的附加必须完整(预分配了内存)
		 * 	- 每个缓冲区的采样数需要一致
		 */
		public get isComplete() {
			const gl = this._gl
			return this.status == gl.FRAMEBUFFER_COMPLETE
		}
		public static isSupport(gl: WebGLRC) {
			return !gl.checkFramebufferStatus(gl.FRAMEBUFFER_UNSUPPORTED)
		}

		get isValid() {
			return this._gl.isFramebuffer(this._frameBuffer)
		}

		/**
		 * https://developer.mozilla.org/zh-CN/docs/Web/API/WebGLRenderingContext/getFramebufferAttachmentParameter
		 */
		getAttachmentParameter(slot: keyof AttachmentSlot, pname: GLenum) {
			const gl = this._gl
			this.use()
			return gl.getFramebufferAttachmentParameter(gl.FRAMEBUFFER, AttachmentSlot[slot], pname)
		}
	}
}
