namespace ogl {
	export class Program {
		protected _gl: WebGLRC
		protected _shaders: Shader[]
		protected _program: WebGLProgram
		constructor(gl: WebGLRC, shaders: Shader[]) {
			this._gl = gl
			this._shaders = shaders.concat()

			this.update()
		}

		update() {
			let program = Program.createProgram(this._gl, this._shaders.map(shader => shader.shader))
			this._program = program!
		}

		use() {
			this._gl.useProgram(this._program)
		}

		rawattr<T extends number | WebGLUniformLocation | Symbol>(type: glAttribute<T>, name: string): T | undefined {
			let gl = this._gl
			let program = this._program
			if (type == attribute) {
				return <T>gl.getAttribLocation(program, name)
			} else if (type == uniform) {
				return <T>gl.getUniformLocation(program, name)
			}
		}

		static createProgram(gl: WebGLRC, shaders: WebGLShader[]): WebGLProgram | null {
			let program = gl.createProgram()!
			for (let shader of shaders) {
				gl.attachShader(program, shader)
			}
			gl.linkProgram(program)
			if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
				console.error(gl.getProgramInfoLog(program))
			}

			gl.validateProgram(program)
			if (gl.getProgramParameter(program, gl.VALIDATE_STATUS)) {
				console.log(gl.getProgramInfoLog(program))
				return program
			} else {
				console.error(gl.getProgramInfoLog(program))
			}

			return null
		}

		validateProgram() {
			return this._gl.validateProgram(this._program)
		}

		release() {
			const gl = this._gl
			gl.deleteProgram(this._program)
			delete (this as any)._program
		}

		get isValid() {
			return this._gl.isProgram(this._program)
		}

		get deleteStatus(): boolean {
			const gl = this._gl
			return gl.getProgramParameter(this._program, gl.DELETE_STATUS);
		}

		get compileStatus(): boolean {
			const gl = this._gl
			return gl.getProgramParameter(this._program, gl.COMPILE_STATUS);
		}

		get validateStatus(): boolean {
			const gl = this._gl
			return gl.getProgramParameter(this._program, gl.VALIDATE_STATUS);
		}

		get attachedShadersCount(): GLint {
			const gl = this._gl
			return gl.getProgramParameter(this._program, gl.ATTACHED_SHADERS);
		}

		get activeAttributesCount(): GLint {
			const gl = this._gl
			return gl.getProgramParameter(this._program, gl.ACTIVE_ATTRIBUTES);
		}

		get activeUniformsCount(): GLint {
			const gl = this._gl
			return gl.getProgramParameter(this._program, gl.ACTIVE_UNIFORMS);
		}

		/**
		 * https://developer.mozilla.org/zh-CN/docs/Web/API/WebGLRenderingContext/getProgramParameter
		 * - gl.SEPARATE_ATTRIBS or gl.INTERLEAVED_ATTRIBS.
		 */
		get transformFeedbackBufferMode(): GLenum {
			const gl = this._gl
			return gl.getProgramParameter(this._program, gl.TRANSFORM_FEEDBACK_BUFFER_MODE);
		}

		get transformFeedbackVaryings(): GLint {
			const gl = this._gl
			return gl.getProgramParameter(this._program, gl.TRANSFORM_FEEDBACK_VARYINGS);
		}

		get activeUniformBlocksCount(): GLint {
			const gl = this._gl
			return gl.getProgramParameter(this._program, gl.ACTIVE_UNIFORM_BLOCKS);
		}

		getFragDataLocation(name: string) {
			const gl = this._gl
			return gl.getFragDataLocation(this._program, name)
		}
	}
}
