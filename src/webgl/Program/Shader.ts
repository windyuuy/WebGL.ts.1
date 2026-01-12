namespace ogl {
	export type _ShaderType = "vertex" | "fragment" | number
	export type ShaderParams = {
		/**
		 * Either gl.VERTEX_SHADER or gl.FRAGMENT_SHADER
		 */
		stype: _ShaderType,
		source: string
	}

	export let _convertShaderType = (stype: _ShaderType): number => {
		if (stype == 'vertex') {
			stype = WebGLRC.VERTEX_SHADER
		} else if (stype == 'fragment') {
			stype = WebGLRC.FRAGMENT_SHADER
		}
		return <number>stype
	}
	export class Shader {
		protected _gl: WebGLRC
		_stype: number
		_stypeRaw: _ShaderType
		protected _source: string
		protected _shader: WebGLShader
		protected _sourceDirty: boolean = false
		constructor(gl: WebGLRC, params: ShaderParams) {
			this._gl = gl

			this._sourceDirty = true

			this._stypeRaw = params.stype
			let stype = _convertShaderType(params.stype)
			this._stype = stype
			this._source = params.source
		}

		update() {
			if (!this._sourceDirty) {
				return
			}
			this._shader = Shader.createShader(this._gl, { source: this._source, stype: this._stype })!
		}

		get shader() {
			this.update()
			return this._shader
		}

		static createShader(gl: WebGLRC, params: ShaderParams): WebGLShader | null {
			let shader = gl.createShader(_convertShaderType(params.stype))!
			gl.shaderSource(shader, params.source)
			gl.compileShader(shader)
			if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
				console.log(gl.getShaderInfoLog(shader))
				return shader
			} else {
				console.error(gl.getShaderInfoLog(shader))
			}
			return null
		}

		release(): boolean {
			const gl = this._gl
			gl.deleteShader(this._shader)
			const delOk = this.deleteStatus
			if (delOk) {
				delete (this as any)._shader
			}
			return delOk
		}

		get isValid(): boolean {
			return this._gl.isShader(this._shader)
		}

		getPrecisionFormat(precisionType: GLenum) {
			const gl = this._gl
			return gl.getShaderPrecisionFormat(this._stype, precisionType)
		}

		get deleteStatus(): boolean {
			const gl = this._gl
			return gl.getShaderParameter(this._shader, gl.DELETE_STATUS);
		}

		get compileStatus(): boolean {
			const gl = this._gl
			return gl.getShaderParameter(this._shader, gl.COMPILE_STATUS);
		}

		get shaderType(): GLenum {
			const gl = this._gl
			return gl.getShaderParameter(this._shader, gl.SHADER_TYPE);
		}
	}
}
