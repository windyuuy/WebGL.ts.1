namespace ogl {
	export class VertexFormat {
		/**
		 * 
		 * @param size 每个属性的长度 [1，2，3，4(default)]
		 * @param type 类型 指定数据类型 [gl.FLOAT (default)|gl.BYTE|gl.SHORT|gl.UNSIGNED_BYTE|gl.UNSIGNED_SHORT|gl.HALF_FLOAT(webgl2 only)]
		 * @param normalized 是否初始化传入的数据 [gl.FALSE|gl.TRUE]
		 * @param stride 每组数据的个数，取值范围 [0-255]
		 * @param offset 指定顶点属性数组中第一部分的字节偏移量，必须是类型的字节长度的倍数。（从0开始）
		 */
		constructor(size: number, type: number = WebGLRC.FLOAT, normalized: boolean = false, stride: number = 0, offset: number = 0) {
			this.size = size
			this.type = type
			this.normalized = normalized
			this.stride = stride
			this.offset = offset
		}
		size: number
		type: number
		normalized: boolean
		stride: number
		offset: number

		clone(values?: {
			size?: number
			type?: number
			normalized?: boolean
			stride?: number
			offset?: number
		}) {
			let ret = new VertexFormat(this.size, this.type, this.normalized, this.stride, this.offset)
			if (values) {
				Object.assign(ret, values)
			}
			return ret
		}
	}

	export class Vertex<F extends VarStorage<any>, T> extends VarDeclare<F, T>{
		attr: number

		protected _gl: WebGLRC

		constructor(gl: WebGLRC, a: F, b: T, decos: VarDecorator[] = []) {
			super(a, b, decos)
			this._gl = gl
		}

		get isValid(): boolean {
			return this.attr >= 0
		}

		enable() {
			/**
			 * 若 this.attr 为 -1，那么会触发错误 `Vertex.ts:57 WebGL: INVALID_VALUE: enableVertexAttribArray: index out of range`
			 */
			this._gl.enableVertexAttribArray(this.attr)
		}
		disable() {
			this._gl.disableVertexAttribArray(this.attr)
		}

		upload(buffer: Buffer, format: VertexFormat) {
			const gl = this._gl
			// 告诉显卡从当前绑定的缓冲区（bindBuffer()指定的缓冲区）中读取顶点数据。
			// 缓冲区对象分配给 attrPosition 变量
			gl.bindBuffer(gl.ARRAY_BUFFER, buffer.buffer)
			// 连接 attrPosition 变量和分配给它的缓冲对象，并指定数据读取布局方式，传输数据
			// https://developer.mozilla.org/zh-CN/docs/Web/API/WebGLRenderingContext/vertexAttribPointer
			// The WebGLRenderingContext.vertexAttribPointer() method of the WebGL API binds the buffer currently bound to gl.ARRAY_BUFFER to a generic vertex attribute of the current vertex buffer object and specifies its layout.
			// 告诉显卡从当前绑定的缓冲区（bindBuffer()指定的缓冲区）中读取顶点数据。
			// WebGL API 的WebGLRenderingContext.vertexAttribPointer()方法绑定当前缓冲区范围到gl.ARRAY_BUFFER, 成为当前顶点缓冲区对象的通用顶点属性并指定它的布局(缓冲区对象中的偏移量) 。
			/**
			 * 若 this.attr 为 -1，那么会触发错误 `Vertex.ts:57 WebGL: INVALID_VALUE: vertexAttribPointer: index out of range`
			 */
			gl.vertexAttribPointer(this.attr, format.size, format.type, format.normalized, format.stride, format.offset)
			gl.bindBuffer(gl.ARRAY_BUFFER, null)
		}

		/**
		 * 
		 * @param divisor: 表示顶点属性的更新频率，每隔多少个实例将重新设置实例的该属性，例如设置为1，那么每个实例的属性都不一样，设置为2则每两个实例相同，3则每三个实例改变属性。而该属性的属性数组大小将为(instance/divisor),instance为之前设置的渲染实例数（primCount），假设在多实例渲染中改变实例的颜色，设divisor为2，instance为100，颜色数组至少为100/2 = 50组rgba数据，才能保证每个实例都有自己的颜色值，不然将是黑漆漆的。最后如果divisor设置为0,将代表是非实例化，渲染的结果是，所有实例都是黑漆漆的，可能这个黑漆漆的结果也不是必然的，我猜想的是这时候着色器的输入变量vec4 color为默认的（0.0，0.0，0.0，1.0）并没有设置它的值，所以是黑色的。
		 * - 所有设置的attr将相对于instance上的所有点作相同的设置，原本四个顶点对应四个不同颜色，设置为instanced之后，将变为四个点都使用第一个颜色，第二个instance使用第二个颜色。
		 * - divisor为0，那么将对应平常的非instanced情况
		 */
		setInstancedDivisor(divisor: number) {
			this._gl.vertexAttribDivisor(this.attr, divisor)
		}
	}
}
