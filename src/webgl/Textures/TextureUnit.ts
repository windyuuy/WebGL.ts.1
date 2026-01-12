namespace ogl {
	export class TextureUnit {
		protected _gl: WebGLRC
		// 纹理单元索引
		protected _index: number
		protected _gateIndex: number
		static TextureUnitGateMap: number[] = []

		static maxFragmentUnits: number = WebGLRC.MAX_TEXTURE_IMAGE_UNITS
		static maxVertexUnits: number = WebGLRC.MAX_VERTEX_TEXTURE_IMAGE_UNITS

		get index(): number {
			return this._index
		}

		constructor(gl: WebGLRC, index: number) {
			this._gl = gl
			this._index = index
			this._gateIndex = TextureUnit.TextureUnitGateMap[this._index]
		}

		/**
		 * 记录当前激活的纹理单元序号
		 */
		static gateIndex: number = 0
		/**
		 * 使用 activeTexture 激活纹理单元
		 */
		active() {
			let gl = this._gl
			// gl.enable(gl.TEXTURE_2D)
			if (this._gateIndex != TextureUnit.gateIndex) {
				logger.log(`active texture unit ${this.index}:${this._gateIndex}`)
				gl.activeTexture(this._gateIndex);
				TextureUnit.gateIndex = this._gateIndex
			}
		}

		set targetTexture2D(texture: AbstractTexture) {
			let gl = this._gl
			texture["_unit"] = this
			gl.activeTexture(this._gateIndex);
			gl.bindTexture(gl.TEXTURE_2D, texture.texture);
		}

		set targetTextureCube(texture: AbstractTexture) {
			let gl = this._gl
			texture["_unit"] = this
			gl.activeTexture(this._gateIndex);
			gl.bindTexture(gl.TEXTURE_CUBE_MAP, texture.texture);
		}

		set targetTexture(texture: AbstractTexture) {
			let gl = this._gl
			texture["_unit"] = this
			gl.activeTexture(this._gateIndex);
			if (texture instanceof CubeTexture) {
				gl.bindTexture(gl.TEXTURE_CUBE_MAP, texture.texture);
			} else {
				gl.bindTexture(gl.TEXTURE_2D, texture.texture);
			}
		}
	}
}
