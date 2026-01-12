namespace gltfloader {
	/**
	 * buffer即为原始数据，无需offset等分割提取规格
	 */
	export class DataBuffer implements IResObj {
		uri?: string
		index: Interger
		byteLength: Interger
		name: string
		data: ArrayBuffer
		extensions: Object
		extras: Object

		static rtype = 'DataBuffer'
		static async from(asset: GltfAsset, id: GlTfId, resPool: ResPool) {
			let item = resPool.getItem(this.rtype, id)
			if (item) { return item }

			let tobj = new this()
			tobj.index = id
			resPool.addItem(this.rtype, id, tobj)

			let tinfo = asset.gltf.buffers![id]
			tobj.name = tinfo.name
			tobj.byteLength = tinfo.byteLength
			tobj.uri = tinfo.uri
			tobj.data = (await asset.bufferData.get(id)).buffer
			return tobj
		}
	}

}
