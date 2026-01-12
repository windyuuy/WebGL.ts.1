
namespace gltfloader {

	export class OcculusionInfo {
		texture: TextureInfoWrap

		strength?: number

		static async from(asset: GltfAsset, tinfo: MaterialOcclusionTextureInfo, resPool: ResPool) {
			let tobj = new OcculusionInfo()
			if (tinfo.strength != undefined) {
				tobj.strength = tinfo.strength
			}
			tobj.texture = await TextureInfoWrap.from(asset, tinfo as TextureInfo, resPool)
			return tobj
		}
	}
}
