
namespace ogl {
	export class Query {
		protected _gl: WebGLRC
		protected _query?: WebGLQuery
		constructor(gl: WebGLRC) {
			this._gl = gl
			this._query = gl.createQuery()
		}

		release() {
			const gl = this._gl
			gl.deleteQuery(this._query!)
			delete this._query
		}

		isValid() {
			return this._gl.isQuery(this._query!)
		}

	}
}
