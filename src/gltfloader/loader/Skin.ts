namespace gltfloader {
	export class Skin {
		inverseBindMatrices: AccessorWrap
		skeleton: NodeWrap
		joints: NodeWrap[]
		name: string
		extensions: Object
		extras: Object

		static rtype = 'Skin'
		static async from(asset: GltfAsset, id: GlTfId, resPool: ResPool) {
			let item = resPool.getItem(this.rtype, id)
			if (item) { return item }

			let tobj = new this()
			resPool.addItem(this.rtype, id, tobj)

			let tinfo = asset.gltf.skins![id]
			tobj.name = tinfo.name

			if (tinfo.skeleton != undefined) {
				tobj.skeleton = await NodeWrap.from(asset, tinfo.skeleton, resPool)
			}
			for (let index of tinfo.joints) {
				tobj.joints.push(await NodeWrap.from(asset, index, resPool))
			}

			if (tinfo.inverseBindMatrices != undefined) {
				tobj.inverseBindMatrices = await AccessorWrap.from(asset, tinfo.inverseBindMatrices, resPool)
			}

			return tobj
		}
	}
}
