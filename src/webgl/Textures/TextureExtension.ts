namespace ogl {
	const tfc = TextureFormatConstant

	export class TextureExtension {
		protected _gl: WebGLRC

		astc?: any // WEBGL_compressed_texture_astc
		pvrtc?: any // WEBGL_compressed_texture_pvrtc
		s3tc?: any // WEBGL_compressed_texture_s3tc
		s3tcs?: any // WEBGL_compressed_texture_s3tc_srgb
		etc1?: any // WEBGL_compressed_texture_etc1
		etc2?: any // WEBGL_compressed_texture_etc2

		constructor(gl: WebGLRC) {
			this._gl = gl
		}

		isSupportExtension(name: string) {
			const tfc = TextureFormatConstant
			let format = 0
			if (name == 'astc') {
				return this.enableTextureSupportExtension(tfc.RGBA_ASTC_4x4_Format)
			} else if (name == 's3tc') {
				return this.enableTextureSupportExtension(tfc.RGB_S3TC_DXT1_Format)
			} else if (name == 's3tcs') {
				return this.enableTextureSupportExtension(tfc.SRGB_S3TC_DXT1_Format)
			} else if (name == 'pvrtc') {
				return this.enableTextureSupportExtension(tfc.RGB_PVRTC_4BPPV1_Format)
			} else if (name == 'etc1') {
				return this.enableTextureSupportExtension(tfc.RGB_ETC1_Format)
			} else if (name == 'etc2') {
				return this.enableTextureSupportExtension(tfc.RGB_ETC2_Format)
			} else {
				const gl = this._gl
				return gl.getExtension(`WEBGL_compressed_texture_${name}`)
					|| gl.getExtension(`MOZ_WEBGL_compressed_texture_${name}`)
					|| gl.getExtension(`WEBKIT_WEBGL_compressed_texture_${name}`)
					|| gl.getExtension(name)
					|| false
			}
		}
		enableTextureSupportExtension(format: GLint | null) {
			if (format == null) {
				return false
			}

			const gl = this._gl
			const exts = this
			if (tfc.RGBA_ASTC_4x4_Format <= format && format <= tfc.RGBA_ASTC_12x12_Format) {
				if (exts.astc == undefined) {
					exts.astc = gl.getExtension('WEBGL_compressed_texture_astc')
						|| null
				}
				return !!exts.astc
			}
			if (tfc.RGB_ETC1_Format <= format && format <= tfc.RGB_ETC1_Format) {
				if (exts.etc1 == undefined) {
					exts.etc1 = gl.getExtension('WEBGL_compressed_texture_etc1')
						|| null
				}
				return !!exts.etc1
			}
			if (tfc.RGB_ETC2_Format <= format && format <= tfc.RGB_ETC2_Format) {
				if (exts.etc2 == undefined) {
					exts.etc2 = gl.getExtension('WEBGL_compressed_texture_etc')
						|| null
				}
				return !!exts.etc2
			}
			if (tfc.RGB_S3TC_DXT1_Format <= format && format <= tfc.RGBA_S3TC_DXT5_Format) {
				if (exts.s3tc == undefined) {
					exts.s3tc = gl.getExtension('WEBGL_compressed_texture_s3tc')
						|| gl.getExtension('MOZ_WEBGL_compressed_texture_s3tc')
						|| gl.getExtension('WEBKIT_WEBGL_compressed_texture_s3tc')
						|| null
				}
				return !!exts.s3tc
			}
			if (tfc.SRGB_S3TC_DXT1_Format <= format && format <= tfc.SRGB_ALPHA_S3TC_DXT5_Format) {
				if (exts.s3tc == undefined) {
					exts.s3tc = gl.getExtension('WEBGL_compressed_texture_s3tc_srgb')
						|| null
				}
				return !!exts.s3tcs
			}
			if (tfc.RGB_PVRTC_4BPPV1_Format <= format && format <= tfc.RGBA_PVRTC_2BPPV1_Format) {
				if (exts.pvrtc == undefined) {
					exts.pvrtc = gl.getExtension('WEBGL_compressed_texture_pvrtc')
						|| gl.getExtension('WEBKIT_WEBGL_compressed_texture_pvrtc')
						|| null
				}
				return !!exts.pvrtc
			}

			return false
		}

	}
}
