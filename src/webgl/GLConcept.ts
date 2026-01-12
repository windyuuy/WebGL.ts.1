namespace ogl {
	export class GLConcept {
		protected _gl: WebGLRC

		depthtest: DepthSwitch
		cullfacetest: CullFaceSwitch

		textureUnits: TextureUnit[] = []

		textureExtension: TextureExtension

		constructor(gl: WebGLRC) {
			this._gl = gl

			this.depthtest = new DepthSwitch(gl)
			this.cullfacetest = new CullFaceSwitch(gl)

			for (let i = 0; i < TextureUnit.maxFragmentUnits; i++) {
				TextureUnit.TextureUnitGateMap.push(gl[`TEXTURE${i}`])
				this.textureUnits.push(new TextureUnit(this._gl, i))
			}

			this.textureExtension = new TextureExtension(gl)
		}

		get glcc() {
			return this._gl
		}

		resetContext(context: RenderContext) {
			context.clearContext(this._gl)
		}

		RenderContext(c?: RenderContextParams): RenderContext {
			let context = new RenderContext(this._gl, c)
			return context
		}

		Buffer(buffertype: number, data: _glBufferTypes): Buffer {
			let buffer = new Buffer(this._gl, buffertype, data)
			return buffer
		}

		VertexBuffer(data?: _glBufferTypes | number[]): VertexBuffer {
			if (data instanceof Array) {
				data = new Float32Array(data as number[])
			}
			let buffer = new VertexBuffer(this._gl, data)
			return buffer
		}

		ElementBuffer(data: _glBufferTypes | number[]): ElementBuffer {
			if (data instanceof Array) {
				data = new Int16Array(data as number[])
			}
			let buffer = new ElementBuffer(this._gl, data)
			return buffer
		}

		Shader(params: ShaderParams): Shader {
			let shader = new Shader(this._gl, params)
			return shader
		}

		Program(shaders: Shader[]): Program {
			let program = new Program(this._gl, shaders)
			return program
		}

		Vertex<F extends glAttribute<any>, T>(a: F, b: T, decos: VarDecorator[] = []): Vertex<F, T> {
			let attr = new Vertex(this._gl, a, b, decos)
			return attr
		}

		VMatrix<F extends glAttribute<any>, T>(a: F, b: T, decos: VarDecorator[] = []): VMatrix<F, T> {
			let attr = new VMatrix(this._gl, a, b, decos)
			return attr
		}

		VInner<F extends glAttribute<any>, T>(a: F, b: T, decos: VarDecorator[] = []): VInner<F, T> {
			let attr = new VInner(this._gl, a, b, decos)
			return attr
		}

		VValue<F extends glAttribute<any>, T extends glValueType>(a: F, b: T, decos: VarDecorator[] = []): VValue<F, T> {
			let attr = new VValue(this._gl, a, b, decos)
			return attr
		}

		Sampler<F extends glAttribute<any>, T>(a: F, b: T, decos: VarDecorator[] = []): Sampler<F, T> {
			let attr = new Sampler(this._gl, a, b, decos)
			return attr
		}

		ShaderDeco<F extends VarParameter, T extends VarPrecision>(a: F, b: T, decos: VarDecorator[] = []): ShaderDeco<F, T> {
			let attr = new ShaderDeco(this._gl, a, b, decos)
			return attr
		}

		TextureUnit(index: number): TextureUnit {
			let unit = new TextureUnit(this._gl, index)
			return unit
		}

		Texture(levels: number = 1): Texture {
			let texture = new Texture(this._gl, levels)
			return texture
		}

		DepthTexture(levels: number = 1): DepthTexture {
			let texture = new DepthTexture(this._gl, levels)
			return texture
		}

		StaticTexture(levels: number = 1): StaticTexture {
			let texture = new StaticTexture(this._gl, levels)
			return texture
		}

		VideoTexture(levels: number = 1): VideoTexture {
			let texture = new VideoTexture(this._gl, levels)
			return texture
		}

		CompressedTexture(levels: number = 1): CompressedTexture {
			let texture = new CompressedTexture(this._gl, levels)
			return texture
		}

		CubeTexture(levels: number = 1): CubeTexture {
			let texture = new CubeTexture(this._gl, levels)
			return texture
		}

		RenderBuffer(): RenderBuffer {
			let buffer = new RenderBuffer(this._gl)
			return buffer
		}

		FrameBuffer(): FrameBuffer {
			let buffer = new FrameBuffer(this._gl)
			return buffer
		}

		SourceDeclear(): SourceDeclear {
			let sdeclare = new SourceDeclear(this._gl)
			return sdeclare
		}

		SourceShader<T extends SourceDeclear>(params: SourceShaderParams<T>) {
			let shader = new SourceShader<T>(this._gl, params)
			return shader
		}

		VertexShader<T extends SourceDeclear>(source?: string, declares?: T) {
			return this.SourceShader({ declares: declares, stype: 'vertex', source: source })
		}

		FragmentShader<T extends SourceDeclear>(source?: string, declares?: T) {
			return this.SourceShader({ declares: declares, stype: 'fragment', source: source })
		}

		SourceProgram(shaders: Shader[]): SourceProgram {
			let program = new SourceProgram(this._gl, shaders)
			return program
		}

		def<T>(cls: new (gl: WebGLRC) => T): T {
			return new cls(this._gl)
		}

		get supportExtensions(): string[] {
			return this._gl.getSupportedExtensions()!
		}
	}
}
