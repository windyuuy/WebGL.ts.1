namespace ogl {
	export class CubeTexture extends AbstractTexture {
		protected _textureType: TextureType = TextureType.TextureCube

		textureSources: TextureData[] | null = null

		updateTextures(textureSources?: TextureData[]) {
			if (!!textureSources) {
				this.textureSources = textureSources
			}
			if (!this.textureSources) {
				return
			}
			this.uploadFaces(this.textureSources)
		}

		uploadFaces(imgs: TextureData[], level: number = 0, format: TextureUploadFormat = defaultTextureUploadFormat) {
			let gl = this._gl
			if (this._unit) {
				this._unit.active()
			}

			for (let i = 0; i < 6; i++) {
				let img = imgs[i]
				let mountPoint = gl.TEXTURE_CUBE_MAP_POSITIVE_X + i
				// if (gl.sversion >= '2') {
				// 	let width = format.width
				// 	if (typeof (width) != 'number') {
				// 		width = img.width
				// 	}
				// 	let height = format.height
				// 	if (typeof (height) != 'number') {
				// 		height = img.height
				// 	}
				// 	gl.texStorage2D(mountPoint,
				// 		this._mipMapLevels,
				// 		format.internalformat || gl.RGBA8,
				// 		width,
				// 		height
				// 	);
				// 	gl.texSubImage2D(mountPoint,
				// 		level,
				// 		format.offsetx || 0,
				// 		format.offsety || 0,
				// 		format.format || gl.RGBA,
				// 		format.type || gl.UNSIGNED_BYTE,
				// 		img)
				// } else {
				gl.texImage2D(mountPoint,
					level,
					format.internalformat || gl.RGBA,
					format.format || gl.RGBA,
					format.type || gl.UNSIGNED_BYTE,
					img)
				// }
			}

			this.markDirty()
		}

	}
}
