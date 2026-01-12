namespace gltfloader {
	export class TextureWrap implements IResObj {
		index: number;
		sampler: Sampler
		source: ImageSource
		name: string
		extensions: Object
		extras: Object

		static rtype = 'TextureWrap'
		static async from(asset: GltfAsset, id: GlTfId, resPool: ResPool) {
			let item = resPool.getItem(this.rtype, id)
			if (item) { return item }

			let tobj = new this()
			tobj.index = id
			resPool.addItem(this.rtype, id, tobj)

			let tinfo = asset.gltf.textures![id]
			tobj.name = tinfo.name
			if (tinfo.sampler != undefined) {
				tobj.sampler = await Sampler.from(asset, tinfo.sampler, resPool)
			}
			if (tinfo.source != undefined) {
				tobj.source = await ImageSource.from(asset, tinfo.source, resPool)
			}
			return tobj
		}
	}
}
