namespace ogl.TextureLoaders {
	export class CompressedTexture {
		image: any
		minFilter: GLint
		format: GLint | null
		needsUpdate: boolean
		mipmaps: { "data": Uint8Array, "width": number, "height": number }[]
	}
}
