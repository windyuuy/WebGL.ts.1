namespace ogl {
	export class CompressedTexture extends AbstractTexture {
		_generateMipmap = false
		upload(pixels: ArrayBufferView, level: number = 0, format: TextureUploadFormat = defaultCompressedTextureUploadFormat) {
			let gl = this._gl
			if (this._unit) {
				this._unit.active()
			}

			gl.compressedTexImage2D(this._textureType,
				level,
				format.internalformat || defaultCompressedTextureUploadFormat.internalformat!,
				format.width!,
				format.height!,
				0, //A GLint specifying the width of the border. Must be 0.
				pixels);

			this.markDirty()
		}

	}
}
