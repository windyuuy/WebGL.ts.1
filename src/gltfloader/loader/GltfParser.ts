namespace gltfloader {
	export class GltfParser {
		loader: GltfLoader
		async load(uri: string) {
			let loader = this.loader
			let asset = await loader.load(uri);
			return await this.parse(asset)
		}

		async parse(asset: GltfAsset) {
			await asset.preFetchAll()
			let gltf = asset.gltf

			let gameWrap = new GameWrap()
			gameWrap.resMG = new ResMG()

			let sceneNodes: SceneWrap[] = []
			for (let scene of gltf.scenes!) {
				let sceneNode = await SceneWrap.from(asset, scene, gameWrap.resMG.resPool)
				sceneNodes.push(sceneNode)
			}
			gameWrap.scenes = sceneNodes

			if (gltf.scene != undefined) {
				gameWrap.defaultSceneIndex = gltf.scene
			}

			return gameWrap
		}
	}
}
