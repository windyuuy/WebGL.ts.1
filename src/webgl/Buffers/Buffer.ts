namespace ogl {
	export type _glBufferTypes = BufferSource | GLsizeiptr
	/**
	 * 缓冲对象
	 */
	export class Buffer {
		protected _gl: WebGLRC
		protected _data?: _glBufferTypes
		protected _buffer: WebGLBuffer
		get buffer() {
			return this._buffer
		}
		protected _buffertype: number
		/**
		 * 
		 * @param gl 
		 * @param buffertype 缓冲区类型, 如: ARRAY_BUFFER 或者 ELEMENT_ARRAY_BUFFER
		 * @param data 
		 */
		constructor(gl: WebGLRC, buffertype: number, data?: _glBufferTypes) {
			this._gl = gl
			this._buffertype = buffertype
			this._data = data
			this._buffer = Buffer.createBuffer(this._gl, this._buffertype, this._data)
		}

		use() {
			Buffer.bindBuffer(this._gl, this._buffertype, this._buffer)
		}

		unused() {
			Buffer.unbindBuffer(this._gl, this._buffertype, this._buffer)
		}

		/**
		 * 使用给定参数创建缓冲区
		 * @param gl 
		 * @param buffertype 
		 * @param data 
		 * @returns 
		 */
		static createBuffer(gl: WebGLRC, buffertype: number, data?: _glBufferTypes): WebGLBuffer {
			let vbo = gl.createBuffer()!
			if (data) {
				gl.bindBuffer(buffertype, vbo)
				gl.bufferData(buffertype, <any>data, gl.STATIC_DRAW)
				gl.bindBuffer(buffertype, null)
			}
			return vbo
		}

		/**
		 * 创建并预先分配缓冲区大小
		 * @param gl 
		 * @param buffertype 
		 * @param size 
		 * @returns 
		 */
		static assignBuffer(gl: WebGLRC, buffertype: number, size: GLsizeiptr): WebGLBuffer {
			return this.createBuffer(gl, buffertype, size)
		}

		static bindBuffer(gl: WebGLRC, buffertype: number, buffer: WebGLBuffer) {
			return gl.bindBuffer(buffertype, buffer)
		}

		static unbindBuffer(gl: WebGLRC, buffertype: number, buffer: WebGLBuffer) {
			return gl.bindBuffer(buffertype, null)
		}

		release() {
			const gl = this._gl
			gl.deleteBuffer(this._buffer)
			delete (this as any)._buffer
		}

		get isValid() {
			return this._gl.isBuffer(this._buffer)
		}

		uploadData(srcData: ArrayBufferView, destOffset: GLsizeiptr = 0, srcOffset?: GLsizeiptr, length?: GLsizei) {
			const gl = this._gl
			gl.bindBuffer(gl.COPY_WRITE_BUFFER, this._buffer)
			if (length != undefined) {
				gl.bufferSubData(gl.COPY_WRITE_BUFFER, destOffset, srcData, srcOffset!, length)
			} else {
				gl.bufferSubData(gl.COPY_WRITE_BUFFER, destOffset, srcData)
			}
			gl.bindBuffer(gl.COPY_WRITE_BUFFER, null)
		}

		uploadDatas(srcDatas: ArrayBufferView[], destOffset: GLsizeiptr = 0) {
			let curOffset = destOffset
			for (let data of srcDatas) {
				this.uploadData(data, curOffset)
				curOffset += data.byteLength
			}
		}

		copyData(targetBuffer: Buffer | ArrayBufferView | SharedArrayBuffer, readOffset: GLsizeiptr, writeOffset: GLsizeiptr, length: GLsizei) {
			const gl = this._gl
			gl.bindBuffer(gl.COPY_READ_BUFFER, this._buffer)
			if (targetBuffer instanceof Buffer) {
				// gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(length), gl.STATIC_DRAW);
				gl.bindBuffer(gl.COPY_WRITE_BUFFER, targetBuffer._buffer)
				gl.copyBufferSubData(gl.COPY_READ_BUFFER, gl.COPY_WRITE_BUFFER, readOffset, writeOffset, length)
				gl.bindBuffer(gl.COPY_WRITE_BUFFER, null)
			} else if (targetBuffer instanceof ArrayBuffer || targetBuffer instanceof SharedArrayBuffer) {
				gl.getBufferSubData(gl.COPY_READ_BUFFER, readOffset, targetBuffer, writeOffset, length)
			} else {
				assert(false)
			}
			gl.bindBuffer(gl.COPY_READ_BUFFER, null)
		}

	}

	export class VertexBuffer extends Buffer {
		constructor(gl: WebGLRC, data?: _glBufferTypes) {
			super(gl, gl.ARRAY_BUFFER, data)
		}
	}

	export class ElementBuffer extends Buffer {
		constructor(gl: WebGLRC, data: _glBufferTypes) {
			super(gl, gl.ELEMENT_ARRAY_BUFFER, data)
		}
	}
}