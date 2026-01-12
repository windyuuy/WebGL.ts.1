namespace ogl {
	export abstract class AbstractTexture {
		protected _gl: WebGLRC
		protected _texture: WebGLTexture | null
		get texture() { return this._texture }
		protected _textureType: TextureType = TextureType.Texture2D

		protected _imgDataDirty: boolean = false

		protected _unit: TextureUnit
		protected _generateMipmap: boolean = true
		protected _mipMapLevels: number = 1

		constructor(gl: WebGLRC, levels: number = 1) {
			this._gl = gl
			this._mipMapLevels = levels
			this._texture = gl.createTexture()
		}

		set textureType(type: TextureType) {
			this._textureType = type
		}
		get textureType(): TextureType {
			return this._textureType
		}

		use() {
			const gl = this._gl
			if (this._unit) {
				this._unit.active()
			}
			logger.log(`bind texture ${this._texture} -> ${TextureUnit.gateIndex - WebGLRC.TEXTURE0}:${TextureUnit.gateIndex}`)
			gl.bindTexture(this._textureType, this._texture);
		}


		unuse() {
			const gl = this._gl
			gl.bindTexture(this._textureType, null)
		}

		upload(img: any, level: number = 0, format: TextureUploadFormat = defaultTextureUploadFormat) { };

		markDirty() {
			this._imgDataDirty = true
		}

		get dirty() {
			return this._imgDataDirty
		}

		update() {
			const gl = this._gl
			if (this._imgDataDirty) {
				this.use()
				if (this._generateMipmap) {
					gl.generateMipmap(this._textureType)
				}
			}
		}

		textureSource: TextureData | null = null

		updateTexture(textureSource?: TextureData) {
			if (!!textureSource) {
				this.textureSource = textureSource
			}
			if (!this.textureSource) {
				return
			}
			this.upload(this.textureSource)
		}

		setParam(target: GLenum, value: GLenum) {
			const gl = this._gl
			gl.texParameteri(gl.TEXTURE_2D, target, value);
		}

		set minfilter(method: TextureFilterMethod) {
			const gl = this._gl
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, glTextureFilterMethod[method]);
		}
		get minfilter(): TextureFilterMethod {
			const gl = this._gl
			return <TextureFilterMethod>glTextureFilterMethod[gl.getTexParameter(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER)]
		}

		set magfilter(method: TextureFilterMethod) {
			const gl = this._gl
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, glTextureFilterMethod[method]);
		}
		get magfilter(): TextureFilterMethod {
			const gl = this._gl
			return <TextureFilterMethod>glTextureFilterMethod[gl.getTexParameter(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER)]
		}

		set wrapS(method: TextureWrapMethod) {
			const gl = this._gl
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, glTextureWrapMethod[method]);
		}
		get wrapS(): TextureWrapMethod {
			const gl = this._gl
			return <TextureWrapMethod>glTextureWrapMethod[gl.getTexParameter(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S)]
		}

		set wrapT(method: TextureWrapMethod) {
			const gl = this._gl
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, glTextureWrapMethod[method]);
		}
		get wrapT(): TextureWrapMethod {
			const gl = this._gl
			return <TextureWrapMethod>glTextureWrapMethod[gl.getTexParameter(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T)]
		}

		set wrapR(method: TextureWrapMethod) {
			const gl = this._gl
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_R, glTextureWrapMethod[method]);
		}
		get wrapR(): TextureWrapMethod {
			const gl = this._gl
			return <TextureWrapMethod>glTextureWrapMethod[gl.getTexParameter(gl.TEXTURE_2D, gl.TEXTURE_WRAP_R)]
		}

		cloneCurrentFrameBuffer(level: number = 0, format: TextureUploadFormat = defaultTextureUploadFormat, frameBufferStart: Vec2 = [0, 0]) {
			const gl = this._gl
			gl.copyTexImage2D(this._textureType,
				level || 0,
				format.internalformat || defaultTextureUploadFormat.internalformat!,
				frameBufferStart[0] || 0,
				frameBufferStart[1] || 1,
				format.width || defaultTextureUploadFormat.width!,
				format.height || defaultTextureUploadFormat.height!,
				format.border || defaultTextureUploadFormat.border!
			);
		}

		cloneCurrentFrameBufferToSubImage(level: number = 0, format: TextureUploadFormat = defaultTextureUploadFormat, frameBufferStart: Vec2 = [0, 0]) {
			const gl = this._gl
			gl.copyTexSubImage2D(this._textureType,
				level || 0,
				format.offsetx || defaultTextureUploadFormat.offsetx!,
				format.offsety || defaultTextureUploadFormat.offsety!,
				frameBufferStart[0] || 0,
				frameBufferStart[1] || 1,
				format.width || defaultTextureUploadFormat.width!,
				format.height || defaultTextureUploadFormat.height!,
			);
		}

		release() {
			const gl = this._gl
			gl.deleteTexture(this._texture)
			delete (this as any)._texture
		}

		get isValid() {
			return this._gl.isTexture(this._texture)
		}

		/**
		 * 各项异性过滤
		 */
		set maxAnisotropy(value: GLfloat) {
			const gl = this._gl
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_ANISOTROPY_EXT, value)
		}
		get maxAnisotropy(): GLfloat {
			const gl = this._gl
			return gl.getTexParameter(gl.TEXTURE_2D, gl.TEXTURE_MAX_ANISOTROPY_EXT)
		}

		// 纹理对象同样要放在场景中显示，当物理远离视点是，纹理对象会被缩放过滤。在这个持续过程中，会出现闪烁现象。为了避免，可以为纹理对象提供一组不同分辨率的图像数据，叫做Mipmap。
		// 你需要提供从最大尺寸到1x1之间所有2的冥次尺寸的图像；glTexImage2D() api从level=0开始设置，0代表最大尺寸。
		// 可以使用API基于最大尺寸图像为纹理产生Mipmaps，glGenerateMipmap(GLenum target)；
		// 有时候可以对Mipmaps的level进行限制，比如不希望有尺寸特别小的mipmap，或者不希望纹理在极大和极小level之间进行切换，这些可以通过API glTexParameter*()完成，参数如下：
		/**
		 * 最大尺寸的level限制
		 */
		set baseLevel(value: GLenum) {
			const gl = this._gl
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_BASE_LEVEL, value)
		}
		get baseLevel() {
			const gl = this._gl
			return gl.getTexParameter(gl.TEXTURE_2D, gl.TEXTURE_BASE_LEVEL)
		}

		/**
		 * 最小尺寸的mipmap level限制；通过这最大最小两个值可以减少需要提供的mipmap
		 */
		set maxLevel(value: GLenum) {
			const gl = this._gl
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_LEVEL, value)
		}
		get maxLevel() {
			const gl = this._gl
			return gl.getTexParameter(gl.TEXTURE_2D, gl.TEXTURE_MAX_LEVEL)
		}

		/**
		 * 影响OpengGL具体渲染时对mimap level的选择
		 */
		set maxLod(value: GLenum) {
			const gl = this._gl
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_LOD, value)
		}
		get maxLod() {
			const gl = this._gl
			return gl.getTexParameter(gl.TEXTURE_2D, gl.TEXTURE_MAX_LOD)
		}

		/**
		 * 影响OpengGL具体渲染时对mimap level的选择
		 */
		set minLod(value: GLenum) {
			const gl = this._gl
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_LOD, value)
		}
		get minLod() {
			const gl = this._gl
			return gl.getTexParameter(gl.TEXTURE_2D, gl.TEXTURE_MIN_LOD)
		}

		set compareFunc(value: GLenum) {
			const gl = this._gl
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, value)
		}
		get compareFunc() {
			const gl = this._gl
			return gl.getTexParameter(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC)
		}

		set compareMode(value: GLenum) {
			const gl = this._gl
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, value)
		}
		get compareMode() {
			const gl = this._gl
			return gl.getTexParameter(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE)
		}

		set immutableFormat(value: GLenum) {
			const gl = this._gl
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_IMMUTABLE_FORMAT, value)
		}
		get immutableFormat() {
			const gl = this._gl
			return gl.getTexParameter(gl.TEXTURE_2D, gl.TEXTURE_IMMUTABLE_FORMAT)
		}

		set immutableLevels(value: GLenum) {
			const gl = this._gl
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_IMMUTABLE_LEVELS, value)
		}
		get immutableLevels() {
			const gl = this._gl
			return gl.getTexParameter(gl.TEXTURE_2D, gl.TEXTURE_IMMUTABLE_LEVELS)
		}

	}
}
