namespace gltfloader {
	export class SceneWrap {
		name?: string
		rawInfo: Scene
		children: NodeWrap[] = []
		/**
		 * 平铺展示所有子节点
		 */
		plainChildren: NodeWrap[] = []

		static async from(asset: GltfAsset, tinfo: Scene, resPool: ResPool) {
			let tobj = new this()
			tobj.rawInfo = tinfo
			tobj.name = tinfo.name

			let gltf = asset.gltf
			let nodeMap: { [key: number]: NodeWrap } = {}
			let nodeInfos = gltf.nodes || []
			for (let nodeIndex = 0; nodeIndex < nodeInfos.length; nodeIndex++) {
				let nodeWrap = await NodeWrap.from(asset, nodeIndex, resPool)
				nodeWrap.nodeIndex = nodeIndex
				nodeMap[nodeIndex] = nodeWrap
			}
			for (let nodeIndex = 0; nodeIndex < nodeInfos.length; nodeIndex++) {
				let nodeWrap = nodeMap[nodeIndex]
				nodeWrap.updateRelations(nodeMap)
			}

			tobj.updateRelations(nodeMap)

			for (let nodeIndex = 0; nodeIndex < nodeInfos.length; nodeIndex++) {
				tobj.plainChildren.push(nodeMap[nodeIndex])
			}

			return tobj
		}

		updateRelations(nodeMap: { [key: number]: NodeWrap }) {
			for (let nodeIndex of this.rawInfo.nodes || []) {
				let node = nodeMap[nodeIndex]
				node && this.children.push(node)
			}
		}

	}
}
