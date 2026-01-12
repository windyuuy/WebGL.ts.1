
namespace renderlib {
	export const BultinEffects = {
		PBR: {
			index: 0,
		},
	}

	export class SamplerData implements IAsset {
		index: number
		magFilter: ogl.TextureFilterMethod
		minFilter: ogl.TextureFilterMethod
		wrapS: ogl.TextureWrapMethod
		wrapT: ogl.TextureWrapMethod
		name: string
	}

	export class TextureSpec implements IAsset {
		index: number
		textureIndex: number
		level: number = 0
		texCood: number
		format: ogl.TextureUploadFormat
	}


	export class UploadTexture implements IAsset {
		index: number
		// texture: TextureSpec
		// sampler: SamplerData
		texture: number
		sampler: number
	}

	export class EffectSpec implements IAsset {
		index: number
		sourceIds: number[]
	}

	export class MaterialSpec implements IAsset {
		index: number
		effectId: number
		// textures: UploadTexture[]
		textures: number[]
		paras: any
	}

	export class SubMeshSpec implements IAsset {
		static indexAcc: number = 0
		constructor() {
			this.index = SubMeshSpec.indexAcc++
		}

		index: number
		meterial: number
		indices: number
		mode: number
		/**
		 * key -> buffer accessor
		 */
		attributes: { [key: string]: number }
	}

	export class MeshSpec implements IAsset {
		index: number
		subMeshes: number[]
	}
}
