namespace ogl {
	export enum ColorFormat {
		RGBA = WebGLRC.RGBA,
	}

	export enum GLBasicType {
		ubyte = WebGLRC.UNSIGNED_BYTE,
	}

	export type TextureData = TexImageSource

	export type TextureUploadFormat = {
		internalformat?: glTextureStoreFormat
		format?: glTextureStoreFormat
		type?: GLBasicType
		width?: number
		height?: number
		border?: number

		offsetx?: number
		offsety?: number
	}
	export let defaultTextureUploadFormat: TextureUploadFormat = {
		internalformat: glTextureStoreFormat.RGBA8,
		format: glTextureStoreFormat.RGBA,
		type: GLBasicType.ubyte,

		offsetx: 0,
		offsety: 0,

		border: 0,
	}
	export let defaultCompressedTextureUploadFormat: TextureUploadFormat = {
		internalformat: glTextureStoreFormat.COMPRESSED_RGBA8_ETC2_EAC,
		format: glTextureStoreFormat.COMPRESSED_RGBA8_ETC2_EAC,
		type: GLBasicType.ubyte,

		offsetx: 0,
		offsety: 0,
		border: 0,
	}

	export enum TextureType {
		// Texture1D=WebGLRC.TEXTURE,
		Texture2D = WebGLRC.TEXTURE_2D,
		// Texture3D=WebGLRC.TEXTURE_3D,
		TextureCube = WebGLRC.TEXTURE_CUBE_MAP,
	}
}
