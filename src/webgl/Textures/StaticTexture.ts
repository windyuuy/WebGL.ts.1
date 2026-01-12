namespace ogl {

	export class StaticTexture extends Texture {

		_storageInited: boolean = false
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
				if (!this._storageInited) {
					gl.texStorage2D(this._textureType,
						this._mipMapLevels,
						format.internalformat || gl.RGBA8,
						width,
						height
					);
					this._storageInited = true
				}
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

	}
}
