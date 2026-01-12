namespace ogl {
	/**
	 * 渲染缓存
	 * - 当我们不从帧缓冲区对象中这些缓冲区采样时，通常首选renderbuffer对象。
	 * - 我们需要深度和模板值进行测试，但是不需要对这些值进行采样，因此renderbuffer对象非常适合此要求。
	 */
	export class RenderBuffer {
		protected _gl: WebGLRC
		protected _renderBuffer: WebGLRenderbuffer
		get renderBuffer() {
			return this._renderBuffer
		}

		/**
		 * https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/renderbufferStorage
		 * @param gl 
		 * @param format 
		 * @param size 
		 */
		constructor(gl: WebGLRC) {
			this._gl = gl
			this._renderBuffer = assert(gl.createRenderbuffer())!
		}

		use() {
			const gl = this._gl
			gl.bindRenderbuffer(gl.RENDERBUFFER, this._renderBuffer)
		}

		unuse() {
			const gl = this._gl
			gl.bindRenderbuffer(gl.RENDERBUFFER, null)
		}

		_assigned: boolean = false
		assign(format: GLenum, width: number, height: number) {
			const gl = this._gl
			if (this._assigned && this._renderBuffer) {
				this.unuse()
				this.release()
				this._assigned = false
				this._renderBuffer = assert(gl.createRenderbuffer())!
			}
			this.use()
			gl.renderbufferStorage(gl.RENDERBUFFER, format, width, height)
			this._assigned = true
		}

		release() {
			const gl = this._gl
			gl.deleteRenderbuffer(this._renderBuffer)
			delete (this as any)._renderBuffer
		}

		get isValid() {
			return this._gl.isRenderbuffer(this._renderBuffer)
		}

		/**
		 * Returns a GLint indicating the width of the image of the currently bound renderbuffer.
		 */
		get width(): GLint {
			const gl = this._gl
			this.use()
			return gl.getRenderbufferParameter(gl.RENDERBUFFER, gl.RENDERBUFFER_WIDTH)
		}
		get height(): GLint {
			const gl = this._gl
			this.use()
			return gl.getRenderbufferParameter(gl.RENDERBUFFER, gl.RENDERBUFFER_HEIGHT)
		}

		/**
		 * Returns a GLenum indicating the internal format of the currently bound renderbuffer. The default is gl.RGBA4. Possible return values:
		 */
		get internalFormat(): GLenum {
			const gl = this._gl
			this.use()
			return gl.getRenderbufferParameter(gl.RENDERBUFFER, gl.RENDERBUFFER_INTERNAL_FORMAT)
		}

		/**
		 * Returns a GLint that is the resolution size (in bits) for the green color.
		 */
		get greenSize(): GLint {
			const gl = this._gl
			this.use()
			return gl.getRenderbufferParameter(gl.RENDERBUFFER, gl.RENDERBUFFER_GREEN_SIZE)
		}

		get blueSize(): GLint {
			const gl = this._gl
			this.use()
			return gl.getRenderbufferParameter(gl.RENDERBUFFER, gl.RENDERBUFFER_BLUE_SIZE)
		}
		get redSize(): GLint {
			const gl = this._gl
			this.use()
			return gl.getRenderbufferParameter(gl.RENDERBUFFER, gl.RENDERBUFFER_RED_SIZE)
		}
		get alphaSize(): GLint {
			const gl = this._gl
			this.use()
			return gl.getRenderbufferParameter(gl.RENDERBUFFER, gl.RENDERBUFFER_ALPHA_SIZE)
		}
		get depthSize(): GLint {
			const gl = this._gl
			this.use()
			return gl.getRenderbufferParameter(gl.RENDERBUFFER, gl.RENDERBUFFER_DEPTH_SIZE)
		}
		get stencilSize(): GLint {
			const gl = this._gl
			this.use()
			return gl.getRenderbufferParameter(gl.RENDERBUFFER, gl.RENDERBUFFER_STENCIL_SIZE)
		}
		/**
		 * gl.RENDERBUFFER_SAMPLES: Returns a GLint indicating the number of samples of the image of the currently bound renderbuffer.
		 */
		get samplesCount(): GLint {
			const gl = this._gl
			this.use()
			return gl.getRenderbufferParameter(gl.RENDERBUFFER, gl.RENDERBUFFER_SAMPLES)
		}
	}
}
