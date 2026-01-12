namespace gltfloader {
	export class NodeWrap implements IResObj {
		name?: string
		index: Interger
		rawInfo: Node
		camera?: Camera
		children: NodeWrap[] = []
		transform: NodeTransform
		mesh: Mesh
		skin?: Skin
		weights?: number[]

		static rtype = 'NodeWrap'
		static async from(asset: GltfAsset, id: GlTfId, resPool: ResPool) {
			let item = resPool.getItem(this.rtype, id)
			if (item) { return item }

			let tobj = new this()
			resPool.addItem(this.rtype, id, tobj)

			let tinfo = asset.gltf.nodes![id]
			tobj.name = tinfo.name
			tobj.index = id
			tobj.transform = await NodeTransform.from(tinfo)
			tobj.rawInfo = tinfo
			if (tinfo.mesh != undefined) {
				tobj.mesh = await Mesh.from(asset, tinfo.mesh, resPool)
			}
			if (tinfo.skin != undefined) {
				tobj.skin = await Skin.from(asset, tinfo.skin, resPool)
			}
			tobj.weights = tinfo.weights
			if (tinfo.camera != undefined) {
				tobj.camera = await Camera.from(asset, tinfo.camera, resPool)
			}
			return tobj
		}

		updateRelations(nodeMap: { [key: number]: NodeWrap }) {
			for (let nodeIndex of this.rawInfo.children || []) {
				let node = nodeMap[nodeIndex]
				node && this.children.push(node)
			}
		}
	}
}
