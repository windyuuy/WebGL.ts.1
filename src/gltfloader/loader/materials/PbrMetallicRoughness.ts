
namespace gltfloader {

	export class PbrMetallicRoughness {
		/**
		 * 底色
		 */
		baseColorFactor: Color4
		/**
		 * 金属底色贴图
		 */
		baseColorTexture: TextureInfoWrap
		/**
		 * 金属度倍率
		 */
		metallicFactor: number = 1
		/**
		 * 粗糙度倍率
		 */
		roughnessFactor: number = 1
		/**
		 * 金属度纹理通道
		 */
		metallicRoughnessTexture?: TextureInfoWrap

		static async from(asset: GltfAsset, tinfo: MaterialPbrMetallicRoughness, resPool: ResPool) {
			let tobj = new PbrMetallicRoughness()
			if (tinfo.metallicFactor != undefined) {
				tobj.metallicFactor = tinfo.metallicFactor
			}
			if (tinfo.roughnessFactor != undefined) {
				tobj.roughnessFactor = tinfo.roughnessFactor
			}
			if (tinfo.baseColorFactor) {
				let c = tinfo.baseColorFactor
				tobj.baseColorFactor = Color4.fromValues(c[0], c[1], c[2], c[3])
			}
			if (tinfo.baseColorTexture) {
				tobj.baseColorTexture = await TextureInfoWrap.from(asset, tinfo.baseColorTexture, resPool)
			}
			if (tinfo.metallicRoughnessTexture) {
				tobj.metallicRoughnessTexture = await TextureInfoWrap.from(asset, tinfo.metallicRoughnessTexture, resPool)
			}
			return tobj
		}
	}
}
