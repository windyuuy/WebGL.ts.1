namespace ogl.TextureLoaders {
	export class KTXLoader extends CompressedTextureLoader {

		parse(buffer: ArrayBuffer, loadMipmaps: boolean): CTextureData {
			let ktx = new KhronosTextureContainer(buffer, 1)

			return {
				mipmaps: ktx.mipmaps(loadMipmaps),
				width: ktx.pixelWidth,
				height: ktx.pixelHeight,
				format: ktx.glInternalFormat,
				isCubemap: ktx.numberOfFaces === 6,
				mipmapCount: ktx.numberOfMipmapLevels,
			};
		}
	}
}
