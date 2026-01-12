
namespace gltfloader {
	export class TextureInfoWrap implements IResObj {
		index: number;
		texture: TextureWrap
		/**
		 * This integer value is used to construct a string in the format `TEXCOORD_<set index>` which is a reference to a key in mesh.primitives.attributes (e.g. A value of `0` corresponds to `TEXCOORD_0`). Mesh must have corresponding texture coordinate attributes for the material to be applicable to it.
		 */
		texCoord: Interger
		extensions: Object
		extras: Object

		static rtype = 'TextureInfoWrap'
		static async from(asset: GltfAsset, tinfo: TextureInfo, resPool: ResPool) {
			let tobj = new this()
			tobj.index = tinfo.index
			tobj.texture = await TextureWrap.from(asset, tinfo.index, resPool)
			tobj.texCoord = tinfo.texCoord || 0
			return tobj
		}
	}
}
