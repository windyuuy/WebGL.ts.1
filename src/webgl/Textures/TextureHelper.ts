namespace ogl {
	function setupVideo(url: string, onready: (video: HTMLVideoElement) => void) {
		const video = document.createElement('video');

		let playing = false;
		let timeupdate = false;

		video.autoplay = true;
		video.muted = true;
		video.loop = true;

		// Waiting for these 2 events ensures
		// there is data in the video

		video.addEventListener('playing', function () {
			playing = true;
			// checkReady();
		}, true);

		video.addEventListener('timeupdate', function () {
			timeupdate = true;
			// checkReady();
		}, true);

		video.src = url;
		video.play();

		// function checkReady() {
		// 	if (playing && timeupdate) {
		// 		onready(video)
		// 	}
		// }
		onready(video)

		return video;
	}

	function setupBinData(source: string, callback: (data: TextureLoaders.CompressedTexture) => void) {
		const loader = new TextureLoaders.KTXLoader();
		loader.load(source, (texture) => {
			callback && callback(texture)
		})
	}

	export class TextureHelper {
		protected _textureExtension: TextureExtension
		constructor(glc: GLConcept) {
			this._textureExtension = glc.textureExtension
		}

		loadFromImg(texture: AbstractTexture, source: string, callback?: (texture: AbstractTexture, img: HTMLImageElement) => void) {
			return new Promise<{ texture: AbstractTexture, img: HTMLImageElement }>((resolve, reject) => {
				let img = new Image();
				img.onload = function () {
					logger.log(`image loaded: ${img.currentSrc}`)
					texture.updateTexture(img)
					texture.update()
					if (callback) {
						callback(texture, img)
					}
					resolve({ texture, img })
				};
				img.src = source;
			})
		}

		loadFromVideo(texture: VideoTexture, source: string, callback?: (texture: Texture, video: HTMLVideoElement) => void) {
			return setupVideo(source, (video) => {
				console.log(`video loaded: ${video.src}`)
				texture.updateTexture(video)
				texture.update()
				if (callback) {
					callback(texture, video)
				}
			})
		}

		loadFromCompressedImageData(texture: CompressedTexture, source: string, callback?: (texture: CompressedTexture, data: TextureLoaders.CompressedTexture) => void) {
			return new Promise<{ texture: CompressedTexture, data: TextureLoaders.CompressedTexture }>((resolve, reject) => {
				setupBinData(source, (data) => {
					console.log(`compressed texture data loaded: ${source}, ${data.format}`)
					this._textureExtension.enableTextureSupportExtension(data.format)
					for (let i = 0; i < data.mipmaps.length; i++) {
						let info = data.mipmaps[i]
						texture.upload(info.data, i, {
							internalformat: data.format!,
							width: info.width,
							height: info.height,
						})
					}
					texture.update()
					callback && callback(texture, data)
					resolve({ texture, data })
				})
			})
		}


		async loadFromCubeImageDatas(texture: CubeTexture, sources: string[], callback?: (texture: CubeTexture, data: HTMLImageElement[]) => void) {
			let loadAwaitList: Promise<{ img: HTMLImageElement }>[] = []
			let imgs: HTMLImageElement[] = []
			for (let source of sources) {
				loadAwaitList.push(new Promise<{ texture: CubeTexture, img: HTMLImageElement }>((resolve, reject) => {
					let img = new Image();
					img.onload = function () {
						logger.log(`image loaded: ${img.currentSrc}`)
						resolve({ texture, img })
					};
					img.src = source;
					imgs.push(img)
				}))
			}
			await Promise.all(loadAwaitList)
			texture.updateTextures(imgs)
			texture.update()
			callback && callback(texture, imgs)
			return { texture, data: imgs }
		}
	}
}
