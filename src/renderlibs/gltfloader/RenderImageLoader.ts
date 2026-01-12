
namespace renderlib {
	export class RenderImageLoader {

		async loadGltfBundle(uri: string, parser: gltfloader.GltfParser): Promise<gltfloader.GameWrap> {
			return await parser.load(uri)
		}

		async buildRenderImageFromScene(gameWrap: gltfloader.GameWrap, sceneIndex: number): Promise<RenderImage> {
			let resPool = relation.compat(gameWrap.resMG.resPool as gltfloader.RawResPool, AssetsManager)
			let scene = gameWrap.scenes[sceneIndex]
			let renderImage = new RenderImage()
			let targetPool = renderImage.assetsManager

			let assetTypes = {
				Sampler: gltfloader.Sampler,
				TextureWrap: gltfloader.TextureWrap,
				BufferView: gltfloader.BufferView,
				Camera: gltfloader.Camera,
				DataBuffer: gltfloader.DataBuffer,
				AccessorWrap: gltfloader.AccessorWrap,
				Material: gltfloader.Material,
				ImageSource: gltfloader.ImageSource,
			}

			// resPool 加载转换为 targetPool
			for (let sampler of resPool.getAssets(assetTypes.Sampler)) {
				let sampleData = relation.clone(SamplerData, sampler)
				targetPool.addAsset(sampleData)
			}
			for (let texture of resPool.getAssets(assetTypes.TextureWrap)) {
				let textureSpec = new TextureSpec()
				textureSpec.index = texture.index
				textureSpec.textureIndex = texture.index
				textureSpec.format = ogl.defaultTextureUploadFormat
				targetPool.addAsset(textureSpec)
			}
			for (let bufferView of resPool.getAssets(assetTypes.BufferView)) {
				let bufferViewMap = new BufferViewMap()
				bufferViewMap.index = bufferView.index
				bufferViewMap.bufferViewId = bufferView.index
				bufferViewMap.bufferId = bufferView.buffer.index
				targetPool.addAsset(bufferViewMap)
			}
			for (let accessorWrap of resPool.getAssets(assetTypes.AccessorWrap)) {
				let accessor = new Accessor()
				accessor.index = accessorWrap.index
				accessor.bufferId = accessorWrap.bufferView.index
				accessor.byteLength = accessorWrap.bufferView.byteLength
				accessor.byteOffset = accessorWrap.byteOffset + accessorWrap.bufferView.byteOffset
				accessor.byteStride = accessorWrap.bufferView.byteStride
				targetPool.addAsset(accessor)
			}
			for (let material of resPool.getAssets(assetTypes.Material)) {
				let materialSpec = new MaterialSpec()
				materialSpec.effectId = BultinEffects.PBR.index
				materialSpec.index = material.index
				let textureInfos: gltfloader.TextureInfoWrap[] = []
				if (material.emissiveTexture != undefined) {
					textureInfos.push(material.emissiveTexture)
				}
				if (material.normalTexture != undefined) {
					textureInfos.push(material.normalTexture.texture)
				}
				if (material.occlusionTexture != undefined) {
					textureInfos.push(material.occlusionTexture.texture)
				}
				if (material.pbrMetallicRoughness != undefined) {
					let pbrMetallicRoughness = material.pbrMetallicRoughness
					if (pbrMetallicRoughness.baseColorTexture != undefined) {
						textureInfos.push(pbrMetallicRoughness.baseColorTexture)
					}
					if (pbrMetallicRoughness.metallicRoughnessTexture != undefined) {
						textureInfos.push(pbrMetallicRoughness.metallicRoughnessTexture)
					}
				}

				textureInfos.forEach(info => {
					let uploadTexture = new UploadTexture()
					uploadTexture.index = info.index
					uploadTexture.sampler = info.texture.sampler.index
					uploadTexture.texture = info.texture.index

					targetPool.addAsset(uploadTexture)
				})

				materialSpec.textures = textureInfos.map(info => info.index)
				targetPool.addAsset(materialSpec)

			}
			for (let imageSource of resPool.getAssets(assetTypes.ImageSource)) {
				targetPool.addAsset(imageSource)
			}

			// 使用 resPool 资源构建 ImageNode
			for (let node of scene.plainChildren) {
				let subMeshes = node.mesh.primitives.map(primitive => {
					let subMesh = new SubMeshSpec()
					subMesh.meterial = primitive.material.index
					subMesh.indices = primitive.indices.index
					subMesh.mode = primitive.mode
					const attributes = primitive.attributes
					for (let key in attributes) {
						subMesh.attributes[key] = attributes[key].accessor.index
					}

					return subMesh
				})
				subMeshes.forEach(subMesh => {
					targetPool.addAsset(subMesh)
				})

				let mesh = new MeshSpec()
				mesh.subMeshes = subMeshes.map(subMesh => subMesh.index)
				mesh.index = node.mesh.index
				targetPool.addAsset(mesh)

				let upNode = new ImageNode()
				upNode.index = node.index
				upNode.mesh = mesh.index

				if (node.camera) {
					let cameraData = new CameraData()
					cameraData.node = node.index
					cameraData.index = node.camera.index
					upNode.camera = cameraData.index

					if (node.camera.perspective) {
						let perspective = node.camera.perspective
						let matTool: ogl.MatIV = new ogl.MatIV()
						let fovy = perspective.yfov
						let aspect = perspective.aspectRatio || 90
						let near = perspective.znear
						let far = perspective.zfar || 100000
						let matrix = matTool.identity(matTool.create());
						matTool.perspective(fovy, aspect, near, far, matrix);
						cameraData.matrix = matrix
						cameraData.mode = "perspective"
					} else if (node.camera.orthographic) {
						let orthographic = node.camera.orthographic
						let matTool: ogl.MatIV = new ogl.MatIV()
						let right = orthographic.xmag / 2
						let left = -right
						let top = orthographic.ymag / 2
						let bottom = -top
						let near = orthographic.znear
						let far = orthographic.zfar || 100000
						let matrix = matTool.identity(matTool.create());
						matTool.ortho(left, right, top, bottom, near, far, matrix);
						cameraData.matrix = matrix
						cameraData.mode = "orthographic"
					}
					targetPool.addAsset(cameraData)
				}

				if (node) {
					let transform = new TransformData()
					upNode.transform = transform
				}
			}

			return renderImage

		}
	}
}
