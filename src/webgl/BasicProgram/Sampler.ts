namespace ogl {
	export class GLSampler {
		protected _gl: WebGLRC
		protected _sampler: WebglSampler
		constructor(gl: WebGLRC) {
			this._gl = gl
			this._sampler = gl.createSampler()
		}

		release() {
			const gl = this._gl
			gl.deleteSampler(this._sampler)
			delete (this as any)._sampler
		}

		isValid() {
			return this._gl.isSampler(this._sampler)
		}

		/**
		 * The WebGL2RenderingContext.bindSampler() method of the WebGL 2 API binds a passed WebGLSampler object to the texture unit at the passed index
		 */
		bindTextureUnit(unit: GLuint) {
			this._gl.bindSampler(unit, this._sampler)
		}

		get compareFunc(): GLenum {
			const gl = this._gl
			return gl.getSamplerParameter(this._sampler, gl.TEXTURE_COMPARE_FUNC)
		}
		set compareFunc(value: GLfloat) {
			const gl = this._gl
			gl.samplerParameterf(this._sampler, gl.TEXTURE_COMPARE_FUNC, value)
		}

		get compareMode(): GLenum {
			const gl = this._gl
			return gl.getSamplerParameter(this._sampler, gl.TEXTURE_COMPARE_MODE)
		}
		set compareMode(value: GLfloat) {
			const gl = this._gl
			gl.samplerParameterf(this._sampler, gl.TEXTURE_COMPARE_MODE, value)
		}

		get magFilter(): GLenum {
			const gl = this._gl
			return gl.getSamplerParameter(this._sampler, gl.TEXTURE_MAG_FILTER)
		}
		set magFilter(value: GLfloat) {
			const gl = this._gl
			gl.samplerParameterf(this._sampler, gl.TEXTURE_MAG_FILTER, value)
		}

		get maxLod(): GLenum {
			const gl = this._gl
			return gl.getSamplerParameter(this._sampler, gl.TEXTURE_MAX_LOD)
		}
		set maxLod(value: GLfloat) {
			const gl = this._gl
			gl.samplerParameterf(this._sampler, gl.TEXTURE_MAX_LOD, value)
		}

		get minFilter(): GLenum {
			const gl = this._gl
			return gl.getSamplerParameter(this._sampler, gl.TEXTURE_MIN_FILTER)
		}
		set minFilter(value: GLfloat) {
			const gl = this._gl
			gl.samplerParameterf(this._sampler, gl.TEXTURE_MIN_FILTER, value)
		}

		get minLod(): GLenum {
			const gl = this._gl
			return gl.getSamplerParameter(this._sampler, gl.TEXTURE_MIN_LOD)
		}
		set minLod(value: GLfloat) {
			const gl = this._gl
			gl.samplerParameterf(this._sampler, gl.TEXTURE_MIN_LOD, value)
		}

		get wrapR(): GLenum {
			const gl = this._gl
			return gl.getSamplerParameter(this._sampler, gl.TEXTURE_WRAP_R)
		}
		set wrapR(value: GLfloat) {
			const gl = this._gl
			gl.samplerParameterf(this._sampler, gl.TEXTURE_WRAP_R, value)
		}

		get wrapS(): GLenum {
			const gl = this._gl
			return gl.getSamplerParameter(this._sampler, gl.TEXTURE_WRAP_S)
		}
		set wrapS(value: GLfloat) {
			const gl = this._gl
			gl.samplerParameterf(this._sampler, gl.TEXTURE_WRAP_S, value)
		}

		get wrapT(): GLenum {
			const gl = this._gl
			return gl.getSamplerParameter(this._sampler, gl.TEXTURE_WRAP_T)
		}
		set wrapT(value: GLfloat) {
			const gl = this._gl
			gl.samplerParameterf(this._sampler, gl.TEXTURE_WRAP_T, value)
		}
	}
}