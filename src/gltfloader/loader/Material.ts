namespace gltfloader {
	export type AlphaMode =
		"OPAQUE" |
		"MASK" |
		"BLEND"

	export class Material implements IResObj {
		index: number;
		name: string
		extensions: Object
		extras: Object

		/**
		 * 金属材质信息
		 */
		pbrMetallicRoughness?: PbrMetallicRoughness

		/**
		 * 纹理通道列表
		 */
		normalTexture?: NormalTextureInfo
		occlusionTexture?: OcculusionInfo
		/**
		 * 发光纹理通道
		 */
		emissiveTexture?: TextureInfoWrap
		/**
		 * 发光倍率
		 */
		emissiveFactor: Color3 = Vector3.create()
		alphaMode: AlphaMode = "OPAQUE"
		/**
		 * Specifies the cutoff threshold when in `MASK` mode. If the alpha value is greater than or equal to this value then it is rendered as fully opaque, otherwise, it is rendered as fully transparent. A value greater than 1.0 will render the entire material as fully transparent. This value is ignored for other modes.
		 */
		alphaCutoff: number = 0.5
		/**
		 * Specifies whether the material is double sided
		 */
		doubleSided: boolean = false

		static rtype = 'Material'
		static async from(asset: GltfAsset, id: GlTfId, resPool: ResPool) {
			let item = resPool.getItem(this.rtype, id)
			if (item) { return item }

			let tobj = new this()
			tobj.index = id
			resPool.addItem(this.rtype, id, tobj)
			let tinfo = asset.gltf.materials![id]
			tobj.name = tinfo.name
			if (tinfo.pbrMetallicRoughness) {
				tobj.pbrMetallicRoughness = await PbrMetallicRoughness.from(asset, tinfo.pbrMetallicRoughness, resPool)
			}
			if (tinfo.normalTexture != undefined) {
				tobj.normalTexture = await NormalTextureInfo.from(asset, tinfo.normalTexture, resPool)
			}
			if (tinfo.occlusionTexture != undefined) {
				tobj.occlusionTexture = await OcculusionInfo.from(asset, tinfo.occlusionTexture, resPool)
			}
			if (tinfo.emissiveTexture != undefined) {
				tobj.emissiveTexture = await TextureInfoWrap.from(asset, tinfo.emissiveTexture, resPool)
			}
			if (tinfo.emissiveFactor != undefined) {
				let c = tinfo.emissiveFactor
				tobj.emissiveFactor = Color3.fromValues(c[0], c[1], c[2])
			}
			if (tinfo.alphaMode != undefined) {
				tobj.alphaMode = tinfo.alphaMode as AlphaMode
			}
			if (tinfo.alphaCutoff != undefined) {
				tobj.alphaCutoff = tinfo.alphaCutoff
			}
			if (tinfo.doubleSided != undefined) {
				tobj.doubleSided = tinfo.doubleSided
			}
			return tobj
		}
	}
}
