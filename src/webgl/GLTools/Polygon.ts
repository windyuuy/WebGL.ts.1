namespace ogl {
	export interface IPolygonOffsetModeMap {
		fill: GLenum
	}
	export const PolygonOffsetModeMap: IPolygonOffsetModeMap = {
		fill: WebGLRC.POLYGON_OFFSET_FILL,
	}
	export type PolygonOffsetMode = keyof IPolygonOffsetModeMap

	export class PolygonOffset {
		_gl: WebGLRC
		constructor(gl: WebGLRC) {
			this._gl = gl
		}

		/**
		 * - https://www.glprogramming.com/red/chapter06.html
		 *  - o = m * factor + r * units
		 *  - where m is the maximum depth slope of the polygon and r is the smallest value guaranteed to produce a resolvable difference in window coordinate depth values. The value r is an implementation-specific constant.
		 * - 示例：https://www.cnblogs.com/edwardloveyou/p/7833639.html
		 *  - 和 gl.drawArrays(gl.TRIANGLES, 0, 9) 配合使用
		 */
		set value({ factor, units }: { factor: GLfloat, units: GLfloat }) {
			const gl = this._gl
			gl.polygonOffset(factor, units)
		}

		enable(mode: PolygonOffsetMode) {
			const gl = this._gl
			gl.enable(PolygonOffsetModeMap[mode])
		}

		disable(mode: PolygonOffsetMode) {
			const gl = this._gl
			gl.disable(PolygonOffsetModeMap[mode])
		}

		get factor(): GLfloat {
			const gl = this._gl
			return gl.getParameter(gl.POLYGON_OFFSET_FACTOR)
		}
		get units(): GLfloat {
			const gl = this._gl
			return gl.getParameter(gl.POLYGON_OFFSET_UNITS)
		}
	}
}
