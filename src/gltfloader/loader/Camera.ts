
namespace gltfloader {

	export class Camera implements IResObj {
		orthographic?: CameraOrthographic
		perspective?: CameraPerspective
		type: "perspective" | "orthographic"
		name: string
		extensions: Object
		extras: Object
		index: Interger

		static rtype = 'Camera'
		static async from(asset: GltfAsset, id: GlTfId, resPool: ResPool) {
			let item = resPool.getItem(this.rtype, id)
			if (item) { return item }

			let tobj = new this()
			tobj.index = id
			resPool.addItem(this.rtype, id, tobj)

			let tinfo = asset.gltf.cameras![id]
			tobj.name = tinfo.name
			tobj.orthographic = tinfo.orthographic
			tobj.perspective = tinfo.perspective

			return tobj
		}
	}

}
