namespace gltfloader {
	export class Mesh {
		name?: string
		index: Interger
		primitives: Primitive[]
		extensions: Object
		extras: Object
		/**
		 * Array of weights to be applied to the Morph Targets.
		 */
		weights: number[]

		static rtype = 'Mesh'
		static async from(asset: GltfAsset, id: GlTfId, resPool: ResPool) {
			let item = resPool.getItem(this.rtype, id)
			if (item) { return item }

			let tobj = new this()
			resPool.addItem(this.rtype, id, tobj)

			let tinfo = asset.gltf.meshes![id]
			tobj.name = tinfo.name
			tobj.index = id
			if (tinfo.primitives) {
				tobj.primitives = await Promise.all(tinfo.primitives.map(async (info) => await Primitive.from(asset, info, resPool)))
			}
			return tobj
		}
	}
}
