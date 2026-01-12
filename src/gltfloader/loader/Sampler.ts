namespace gltfloader {
	export enum TextureWrapMethod {
		REPEAT = 33071,
		MIRRORED_REPEAT = 33648,
		CLAMP_TO_EDGE = 10497,
	}

	export enum TextureFilterMethod {
		NEAREST = 9728,
		LINEAR = 9729,
		NEAREST_MIPMAP_NEAREST = 9984,
		NEAREST_MIPMAP_LINEAR = 9985,
		LINEAR_MIPMAP_NEAREST = 9986,
		LINEAR_MIPMAP_LINEAR = 9987,
	}
	export class Sampler implements IResObj {
		index: number;
		magFilter: TextureFilterMethod
		minFilter: TextureFilterMethod
		wrapS: TextureWrapMethod
		wrapT: TextureWrapMethod
		name: string
		extensions: Object
		extras: Object

		static rtype = 'Sampler'
		static async from(asset: GltfAsset, id: GlTfId, resPool: ResPool) {
			let item = resPool.getItem(this.rtype, id)
			if (item) { return item }

			let tobj = new this()
			tobj.index = id
			resPool.addItem(this.rtype, id, tobj)

			let tinfo = asset.gltf.samplers![id]
			tobj.name = tinfo.name
			if (tinfo.magFilter != undefined) {
				tobj.magFilter = tinfo.magFilter
			}
			if (tinfo.minFilter != undefined) {
				tobj.minFilter = tinfo.minFilter
			}
			if (tinfo.wrapS != undefined) {
				tobj.wrapS = tinfo.wrapS
			}
			if (tinfo.wrapT != undefined) {
				tobj.wrapT = tinfo.wrapT
			}
			tobj.name = tinfo.name

			return tobj
		}
	}
}
