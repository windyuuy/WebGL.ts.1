
namespace gltfloader {

	export class NormalTextureInfo {
		texture: TextureInfoWrap

		scale?: number

		static async from(asset: GltfAsset, tinfo: MaterialNormalTextureInfo, resPool: ResPool) {
			let tobj = new NormalTextureInfo()
			if (tinfo.scale != undefined) {
				tobj.scale = tinfo.scale
			}
			tobj.texture = await TextureInfoWrap.from(asset, tinfo as TextureInfo, resPool)
			return tobj
		}
	}
}