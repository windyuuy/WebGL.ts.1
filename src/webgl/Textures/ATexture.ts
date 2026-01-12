namespace ogl {
	export class Texture extends AbstractTexture {
		upload(img: TextureData, level: number = 0, format: TextureUploadFormat = defaultTextureUploadFormat) {
			let gl = this._gl
			if (this._unit) {
				this._unit.active()
			}
			if (gl.sversion >= '2') {
				let width = format.width
				if (typeof (width) != 'number') {
					width = img.width
				}
				let height = format.height
				if (typeof (height) != 'number') {
					height = img.height
				}
				gl.texStorage2D(this._textureType,
					this._mipMapLevels,
					format.internalformat || gl.RGBA8,
					width,
					height
				);
				gl.texSubImage2D(this._textureType,
					level,
					format.offsetx || 0,
					format.offsety || 0,
					format.format || gl.RGBA,
					format.type || gl.UNSIGNED_BYTE,
					img);
			} else {
				gl.texImage2D(this._textureType,
					level,
					format.internalformat || gl.RGBA,
					format.format || gl.RGBA,
					format.type || gl.UNSIGNED_BYTE,
					img)
			}

			this.markDirty()
		}

		/**
		 * - internalformat:
		 * 	- WebGL 2.0 requires signed internalformat for glTexImage2D DEPTH_COMPONENT16
		 * 	- Float Depth Texture only supported in WebGL2.0 DEPTH_COMPONENT32F
		 */
		assign(level: number = 0, format: TextureUploadFormat = defaultTextureUploadFormat) {
			let gl = this._gl
			if (this._unit) {
				this._unit.active()
			}
			let width = format.width!
			let height = format.height!
			if (gl.sversion >= '2') {
				gl.texStorage2D(this._textureType,
					this._mipMapLevels,
					format.internalformat || gl.RGBA8,
					width,
					height
				);
			} else {
				gl.texImage2D(this._textureType,
					level,
					format.internalformat || gl.RGBA,
					width, height,
					0,
					format.format || gl.RGBA,
					format.type || gl.UNSIGNED_BYTE,
					null)
			}

			this.markDirty()
		}
	}
}
