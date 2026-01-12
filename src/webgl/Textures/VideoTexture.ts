namespace ogl {
	export class VideoTexture extends Texture {

		protected _generateMipmap: boolean = false
		protected _storageAssgined: boolean = false
		upload(video: HTMLVideoElement, level: number = 0, format: TextureUploadFormat = defaultTextureUploadFormat) {
			let gl = this._gl

			if (video.readyState < video.HAVE_CURRENT_DATA) {
				return
			}

			if (this._unit) {
				this._unit.active()
			}

			if (!this._storageAssgined) {
				this._storageAssgined = true
				gl.texImage2D(this._textureType,
					level,
					format.internalformat || defaultTextureUploadFormat.internalformat!,
					format.format || defaultTextureUploadFormat.format!,
					format.type || gl.UNSIGNED_BYTE,
					video)
			} else {
				gl.texSubImage2D(this._textureType,
					level,
					format.offsetx || 0,
					format.offsety || 0,
					format.format || gl.RGBA,
					format.type || gl.UNSIGNED_BYTE,
					video)
			}

			this.markDirty()
		}

	}
}
