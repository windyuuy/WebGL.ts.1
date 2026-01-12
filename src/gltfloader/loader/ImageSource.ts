namespace gltfloader {
	export class ImageSource implements IResObj {
		index: GlTfId
		uri: string = ""
		image: TexImageSource

		static rtype = 'ImageSource'
		static async from(asset: GltfAsset, id: GlTfId, resPool: ResPool) {
			let item = resPool.getItem(this.rtype, id)
			if (item) { return item }

			let tobj = new this()
			tobj.index = id
			resPool.addItem(this.rtype, id, tobj)
			let tinfo = asset.gltf.images![id]
			if (tinfo.uri) {
				tobj.uri = tinfo.uri
			}
			tobj.image = await asset.imageData.get(id)
			return tobj
		}
	}

}
