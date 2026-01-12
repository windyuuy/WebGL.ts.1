namespace ogl.TextureLoaders {
	export type CTextureData = {
		mipmaps: any[],
		width: number,
		height: number,
		format: number | null,
		isCubemap: boolean,
		mipmapCount: number,
	}

	export const LinearFilter = 1006

	export class CompressedTextureLoader {

		manager: LoadingManager
		path: string
		constructor(manager?: LoadingManager) {
			this.manager = (manager !== undefined) ? manager : DefaultLoadingManager
		}

		_parser(buffer: ArrayBuffer, loadMipmaps: boolean): CTextureData {
			return this.parse(buffer, loadMipmaps)
		}

		parse(buffer: ArrayBuffer, loadMipmaps: boolean): CTextureData {
			return {
				format: 0,
				height: 0,
				isCubemap: true,
				mipmapCount: 0,
				mipmaps: [],
				width: 0
			}
		}

		load(url: string, onLoad?: (t: CompressedTexture) => void, onProgress?: Function, onError?: Function) {

			var scope = this;

			var images: any = [];

			var texture = new CompressedTexture();
			texture.image = images;

			var loader = new FileLoader(this.manager);
			loader.setPath(this.path);
			loader.setResponseType('arraybuffer');

			function loadTexture(i: number) {

				loader.load(url[i], function (buffer: ArrayBuffer) {

					var texDatas = scope._parser(buffer, true);

					images[i] = {
						width: texDatas.width,
						height: texDatas.height,
						format: texDatas.format,
						mipmaps: texDatas.mipmaps
					};

					loaded += 1;

					if (loaded === 6) {

						if (texDatas.mipmapCount === 1)
							texture.minFilter = LinearFilter;

						texture.format = texDatas.format;
						texture.needsUpdate = true;

						if (onLoad) onLoad(texture);

					}

				}, onProgress, onError);

			}

			if (Array.isArray(url)) {

				var loaded = 0;

				for (var i = 0, il = url.length; i < il; ++i) {

					loadTexture(i);

				}

			} else {

				// compressed cubemap texture stored in a single DDS file

				loader.load(url, function (buffer: ArrayBuffer) {

					var texDatas = scope._parser(buffer, true);

					if (texDatas.isCubemap) {

						var faces = texDatas.mipmaps.length / texDatas.mipmapCount;

						for (var f = 0; f < faces; f++) {

							images[f] = { mipmaps: [] };

							for (var i = 0; i < texDatas.mipmapCount; i++) {

								images[f].mipmaps.push(texDatas.mipmaps[f * texDatas.mipmapCount + i]);
								images[f].format = texDatas.format;
								images[f].width = texDatas.width;
								images[f].height = texDatas.height;

							}

						}

					} else {

						texture.image.width = texDatas.width;
						texture.image.height = texDatas.height;
						texture.mipmaps = texDatas.mipmaps;

					}

					if (texDatas.mipmapCount === 1) {

						texture.minFilter = LinearFilter;

					}

					texture.format = texDatas.format;
					texture.needsUpdate = true;

					if (onLoad) onLoad(texture);

				}, onProgress, onError);

			}

			return texture;

		}

		setPath(value: string) {

			this.path = value;
			return this;

		}
	}
}
