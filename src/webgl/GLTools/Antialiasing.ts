namespace ogl {
	export class SampleCoverage {
		_gl: WebGLRC
		constructor(gl: WebGLRC) {
			this._gl = gl
		}

		/**
		 * 指定多重采样覆盖率参数
		 */
		set values({ value, invert }: { value: GLclampf, invert: GLboolean }) {
			const gl = this._gl
			gl.sampleCoverage(value, invert)
		}

		get value(): GLclampf {
			const gl = this._gl
			return gl.getParameter(gl.SAMPLE_COVERAGE_VALUE)
		}
		get invert(): boolean {
			const gl = this._gl
			return gl.getParameter(gl.SAMPLE_COVERAGE_INVERT)
		}
	}

	export class Antialiasing {
		_gl: WebGLRC
		constructor(gl: WebGLRC) {
			this._gl = gl
			this.sampleCoverage = new SampleCoverage(this._gl)
		}

		sampleCoverage: SampleCoverage

		/**
		 * - https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/hint
		 * - https://www.glprogramming.com/red/chapter06.html
		 */
		set hint({ target, hint }: { target: GLenum, hint: GLenum }) {
			const gl = this._gl
			gl.hint(target, hint)
		}

	}
}
