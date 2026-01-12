namespace ogl {
	export class VInner<F extends VarStorage<any>, T> extends VarDeclare<F, T>{

		protected _gl: WebGLRC

		constructor(gl: WebGLRC, a: F, b: T, decos: VarDecorator[] = []) {
			super(a, b, decos)
			this._gl = gl
		}
	}

	export class VValue<F extends VarStorage<any>, T extends glValueType> extends VarDeclare<F, T>{

		attr: WebGLUniformLocation

		protected _gl: WebGLRC

		constructor(gl: WebGLRC, a: F, b: T, decos: VarDecorator[] = []) {
			super(a, b, decos)
			this._gl = gl
		}

		upload(...data: (number | Array<number>)[]) {
			const gl = this._gl
			if (this._valueType['veclen']) {
				const veclen = this._valueType['veclen']
				const innertype = this._valueType['innertype']
				if (data.length == 1 && data[0] instanceof Array) {
					gl[`uniform${veclen}${innertype}v`](this.attr, ...data)
				} else {
					gl[`uniform${veclen}${innertype}v`](this.attr, data)
				}
			}
		}

	}

	export class VMatrix<F extends VarStorage<any>, T> extends VarDeclare<F, T>{

		protected _gl: WebGLRC

		constructor(gl: WebGLRC, a: F, b: T, decos: VarDecorator[] = []) {
			super(a, b, decos)
			this._gl = gl
		}

		/**
		 * 
		 * @param matrix 
		 * @param transpose GLboolean 指定是否转置矩阵。必须为 false
		 */
		upload(matrix: MMatrix, transpose: boolean = false) {
			let gl = this._gl
			matrix.update()
			/**
			 * matrix Float32Array 型或者是 GLfloat 序列值.假定值以列主要顺序提供
			 */
			gl.uniformMatrix4fv(this.attr, transpose, matrix.matrix)
		}
	}

	export class Sampler<F extends VarStorage<any>, T> extends VarDeclare<F, T>{

		protected _gl: WebGLRC

		constructor(gl: WebGLRC, a: F, b: T, decos: VarDecorator[] = []) {
			super(a, b, decos)
			this._gl = gl
		}

		protected _unit: TextureUnit | null = null
		set unit(value: TextureUnit) {
			let gl = this._gl
			this._unit = value
			gl.uniform1i(this.attr, this._unit.index);
		}
		get unit(): TextureUnit {
			return this._unit!
		}

	}

	export class ShaderDeco<F extends VarParameter, T extends VarPrecision> extends VarDeclare<F, T>{

		protected _gl: WebGLRC

		constructor(gl: WebGLRC, a: F, b: T, decos: VarDecorator[] = []) {
			super(a, b, decos)
			this._gl = gl
		}

	}
}
