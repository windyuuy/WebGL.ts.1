namespace ogl {

	/**
	 * 保存 VBO/IBO 等的绑定设置, 简化绘制时的绑定切换                              nb.,mn <>>>>>><操作
	 */
	export class VertexArrayObject {
		protected _gl: WebGLRC
		protected _vertexArray: WebGLVertexArrayObject
		constructor(gl: WebGLRC) {
			this._gl = gl
			this._vertexArray = gl.createVertexArray()
		}

		release(): void {
			const gl = this._gl
			gl.deleteVertexArray(this._vertexArray)
			delete (this as any)._vertexArray
		}

		isValid(): boolean {
			return this._gl.isVertexArray(this._vertexArray)
		}

		/**
		 * 使用此VAO记录绑定关系
		 */
		startRecord(): void {
			this._gl.bindVertexArray(this._vertexArray)
		}

		/**
		 * 停止记录
		 */
		stopRecord(): void {
			this._gl.bindVertexArray(null)
		}
	}
}