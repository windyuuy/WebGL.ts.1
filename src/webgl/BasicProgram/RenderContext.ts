namespace ogl {
	export let getGLContext = (canvas: HTMLCanvasElement): WebGLRC => {
		let gl: WebGLRC | null = null
		if (!gl) {
			gl = <WebGLRC><any>(canvas.getContext('webgl2') || (canvas.getContext('experimental-webgl2') as (WebGL2RenderingContext | null)))
			if (gl) {
				gl.sversion = '2'
			}
		}
		if (!gl) {
			gl = <WebGLRC>canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
			if (gl) {
				gl.sversion = '1'
				extendFromWebgl1_2(gl)
				gl.sversion = '1_2'
			}
		}
		extendExtensions(gl)

		assert(!!gl, 'no gl rendering context found')

		return gl!
	}

	export interface RenderContextParams {
		color?: c4b
		depth?: number
		stencil?: number
	}

	export class RenderContext {
		protected _gl: WebGLRC
		protected _color: c4b
		protected _depth: number
		protected _mark: number
		protected _stencil: number

		constructor(gl: WebGLRC, context?: RenderContextParams) {
			this._gl = gl

			if (context) {
				for (let key in context) {
					this[`_${key}`] = context[key]
				}
				this.compile()
			}
		}

		compile() {
			const gl: WebGLRC = this._gl
			let mark = 0
			if (this._color) {
				mark |= gl.COLOR_BUFFER_BIT
			}
			if (this._depth) {
				mark |= gl.DEPTH_BUFFER_BIT
			}
			this._mark = mark
		}

		clearContext(gl: WebGLRC) {
			if (this._color) {
				const color = this._color
				gl.clearColor(color.red, color.green, color.blue, color.alpha)
			}
			if (this._depth) {
				const depth = this._depth
				gl.clearDepth(depth)
			}
			if (this._stencil != 0) {
				const stencil = this._stencil
				gl.clearStencil(stencil)
			}
			if (this._mark != 0) {
				gl.clear(this._mark)
			}
		}

		get isValid() {
			return !this._gl.isContextLost()
		}

		get attributes(): WebGLContextAttributes | null {
			return this._gl.getContextAttributes()
		}

		get canvas() {
			return this._gl.canvas
		}

		get drawingBufferWidth() {
			return this._gl.drawingBufferWidth
		}

		get drawingBufferHeight() {
			return this._gl.drawingBufferHeight
		}

		release() {
			var extension = this._gl.getExtension('WEBGL_lose_context')
			if (extension) {
				extension.loseContext()
			}
		}

		restore() {
			var extension = this._gl.getExtension('WEBGL_lose_context')
			if (extension) {
				extension.restoreContext()
			}
		}

	}

}