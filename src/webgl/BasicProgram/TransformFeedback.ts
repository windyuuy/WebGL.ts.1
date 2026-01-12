namespace ogl {

	export class TransformFeedback {
		protected _gl: WebGLRC
		protected _transformFeedback: WebGLTransformFeedback
		constructor(gl: WebGLRC) {
			this._gl = gl
			this._transformFeedback = gl.createTransformFeedback()
		}

		release() {
			const gl = this._gl
			gl.deleteTransformFeedback(this._transformFeedback)
			delete (this as any)._transformFeedback
		}

		isValid() {
			return this._gl.isTransformFeedback(this._transformFeedback)
		}

		use(target: GLenum = WebGLRC.TRANSFORM_FEEDBACK) {
			this._gl.bindTransformFeedback(target, this._transformFeedback)
		}

		begin(primitiveMode: GLenum) {
			this._gl.beginTransformFeedback(primitiveMode)
		}

		end() {
			this._gl.endTransformFeedback()
		}

		pause() {
			this._gl.pauseTransformFeedback()
		}

		resume() {
			this._gl.resumeTransformFeedback()
		}
	}
}
