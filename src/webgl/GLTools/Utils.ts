namespace ogl {
	enum EquationMode {
		/**
		 * - RrGrBr=sRRs+dRRd=sGGs+dGGd=sBBs+dBBdRr=sRRs+dRRdGr=sGGs+dGGdBr=sBBs+dBBd
		 * - Ar=sAAs+dAAdAr=sAAs+dAAd
		 */
		FUNC_ADD = WebGLRC.FUNC_ADD,
		/**
		 * - RrGrBr=sRRs−dRRd=sGGs−dGGd=sBBs−dBBdRr=sRRs−dRRdGr=sGGs−dGGdBr=sBBs−dBBd
		 * - Ar=sAAs−dAAdAr=sAAs−dAAd
		 */
		FUNC_SUBTRACT = WebGLRC.FUNC_SUBTRACT,
		/**
		 * - RrGrBr=dRRd−sRRs=dGGd−sGGs=dBBd−sBBsRr=dRRd−sRRsGr=dGGd−sGGsBr=dBBd−sBBs
		 * - Ar=dAAd−sAAsAr=dAAd−sAAs
		 */
		FUNC_REVERSE_SUBTRACT = WebGLRC.FUNC_REVERSE_SUBTRACT,
		/**
		 * - RrGrBr=min(Rs,Rd)=min(Gs,Gd)=min(Bs,Bd)Rr=min(Rs,Rd)Gr=min(Gs,Gd)Br=min(Bs,Bd)
		 * - Ar=min(As,Ad)Ar=min(As,Ad)
		 */
		// MIN=WebGLRC.MIN,
		/**
		 * - RrGrBr=max(Rs,Rd)=max(Gs,Gd)=max(Bs,Bd)Rr=max(Rs,Rd)Gr=max(Gs,Gd)Br=max(Bs,Bd)
		 * - Ar=max(As,Ad)
		 */
		// MAX=WebGLRC.MAX,
	}
	enum BlendFuncMode {
		/**
		 * - RGB Factor: (0, 0, 0)
		 * - Alpha Factor: 0
		 **/
		ZERO = WebGLRC.ZERO,
		/**
		 * - RGB Factor: (1, 1, 1)
		 * - Alpha Factor: 1
		 **/
		ONE = WebGLRC.ONE,
		/**
		 * - RGB Factor: (Rs0, Gs0, Bs0)
		 * - Alpha Factor: As0
		 **/
		SRC_COLOR = WebGLRC.SRC_COLOR,
		/**
		 * - RGB Factor: (1, 1, 1) - (Rs0, Gs0, Bs0)
		 * - Alpha Factor: 1 - As0
		 **/
		ONE_MINUS_SRC_COLOR = WebGLRC.ONE_MINUS_SRC_COLOR,
		/**
		 * - RGB Factor: (Rd, Gd, Bd)
		 * - Alpha Factor: Ad
		 **/
		DST_COLOR = WebGLRC.DST_COLOR,
		/**
		 * - RGB Factor: (1, 1, 1) - (Rd, Gd, Bd)
		 * - Alpha Factor: 1 - Ad
		 **/
		ONE_MINUS_DST_COLOR = WebGLRC.ONE_MINUS_DST_COLOR,
		/**
		 * - RGB Factor: (As0, As0, As0)
		 * - Alpha Factor: As0
		 **/
		SRC_ALPHA = WebGLRC.SRC_ALPHA,
		/**
		 * - RGB Factor: (1, 1, 1) - (As0, As0, As0)
		 * - Alpha Factor: 1 - As0
		 **/
		ONE_MINUS_SRC_ALPHA = WebGLRC.ONE_MINUS_SRC_ALPHA,
		/**
		 * - RGB Factor: (Ad, Ad, Ad)
		 * - Alpha Factor: Ad
		 **/
		DST_ALPHA = WebGLRC.DST_ALPHA,
		/**
		 * - RGB Factor: (1, 1, 1) - (Ad, Ad, Ad)
		 * - Alpha Factor: Ad
		 **/
		ONE_MINUS_DST_ALPHA = WebGLRC.ONE_MINUS_DST_ALPHA,
		/**
		 * - RGB Factor: (Rc, Gc, Bc)
		 * - Alpha Factor: Ac
		 **/
		CONSTANT_COLOR = WebGLRC.CONSTANT_COLOR,
		/**
		 * - RGB Factor: (1, 1, 1) - (Rc, Gc, Bc)
		 * - Alpha Factor: 1 - Ac
		 **/
		ONE_MINUS_CONSTANT_COLOR = WebGLRC.ONE_MINUS_CONSTANT_COLOR,
		/**
		 * - RGB Factor: (Ac, Ac, Ac)
		 * - Alpha Factor: Ac
		 **/
		CONSTANT_ALPHA = WebGLRC.CONSTANT_ALPHA,
		/**
		 * - RGB Factor: (1, 1, 1) - (Ac, Ac, Ac)
		 * - Alpha Factor: 1 - Ac
		 **/
		ONE_MINUS_CONSTANT_ALPHA = WebGLRC.ONE_MINUS_CONSTANT_ALPHA,
		/**
		 * - RGB Factor: (i, i, i)
		 * - Alpha Factor: 1
		 **/
		SRC_ALPHA_SATURATE = WebGLRC.SRC_ALPHA_SATURATE,
	}

	/**
	 * - https://blog.csdn.net/junzia/article/details/76580379
	 * - 总体公式：最终颜色(颜色、因子、方程式)=>(目标颜色*目标因子)@(源颜色*源因子); 其中@表示一种运算符。
	 */
	export class Blend {
		_gl: WebGLRC

		constructor(gl: WebGLRC) {
			this._gl = gl
		}

		enable() {
			const gl = this._gl
			gl.enable(gl.BLEND)
		}
		disable() {
			const gl = this._gl
			gl.disable(gl.BLEND)
		}

		/**
		 * 设置混合因子
		 */
		set color({ red, green, blue, alpha }: { red: GLclampf, green: GLclampf, blue: GLclampf, alpha: GLclampf }) {
			const gl = this._gl
			gl.blendColor(red, green, blue, alpha)
		}

		/** 设置如何由混合因子生成混合系数 */
		set func({ sfactor, srcAlpha, dfactor, dstAlpha }: { sfactor: BlendFuncMode, srcAlpha: BlendFuncMode, dfactor: BlendFuncMode, dstAlpha: BlendFuncMode }) {
			const gl = this._gl
			if (srcAlpha == undefined) {
				gl.blendFunc(sfactor, dfactor)
			} else {
				gl.blendFuncSeparate(sfactor, dfactor, srcAlpha, dstAlpha)
			}
		}

		/** 设置源和目颜色如何混合 */
		set equation({ mode, modeAlpha }: { mode: EquationMode, modeAlpha: EquationMode }) {
			const gl = this._gl
			if (modeAlpha == undefined) {
				gl.blendEquation(mode)
			} else {
				gl.blendEquationSeparate(mode, modeAlpha)
			}
		}

	}

	export interface IStencilPassFuncMap {
		/**
		 * Never pass
		 */
		'false': GLenum

		/**
		 * Pass if (ref & mask) <  (stencil & mask)
		 */
		'<': GLenum

		/**
		 * Pass if (ref & mask) =  (stencil & mask)
		 */
		'==': GLenum

		/**
		 * Pass if (ref & mask) <= (stencil & mask)
		 */
		"<=": GLenum

		/**
		 * Pass if (ref & mask) >  (stencil & mask)
		 */
		">": GLenum

		/**
		 * Pass if (ref & mask) != (stencil & mask)
		 */
		"!=": GLenum

		/**
		 * Pass if (ref & mask) >= (stencil & mask)
		 */
		">=": GLenum

		/**
		 * Always pass
		 */
		'true': GLenum
	}
	const StencilPassFuncMap: IStencilPassFuncMap = {
		'false': WebGLRC.NEVER,
		'<': WebGLRC.LESS,
		'==': WebGLRC.EQUAL,
		"<=": WebGLRC.LEQUAL,
		">": WebGLRC.GREATER,
		"!=": WebGLRC.NOTEQUAL,
		">=": WebGLRC.GEQUAL,
		'true': WebGLRC.ALWAYS,
	}
	export type StencilPassFunc = keyof IStencilPassFuncMap

	const _rStencilPassFuncMap = {}
	for (const key in StencilPassFuncMap) {
		const value = StencilPassFuncMap[key]
		_rStencilPassFuncMap[value] = key
	}

	export interface IStencilPassOpMap {
		"keep": GLenum
		"=0": GLenum
		"replace": GLenum
		'++': GLenum
		'c++': GLenum
		'--': GLenum
		'c--': GLenum
		'-': GLenum
	}
	const StencilPassOpMap: IStencilPassOpMap = {
		"keep": WebGLRC.KEEP,
		"=0": WebGLRC.ZERO,
		"replace": WebGLRC.REPLACE,
		'++': WebGLRC.INCR,
		'c++': WebGLRC.INCR_WRAP,
		'--': WebGLRC.DECR,
		'c--': WebGLRC.DECR_WRAP,
		'-': WebGLRC.INVERT,
	}
	export type StencilPassOp = keyof IStencilPassOpMap

	export class StencilProcess {
		_gl: WebGLRC
		constructor(gl: WebGLRC) {
			this._gl = gl
		}

		get enabled(): boolean {
			const gl = this._gl
			return gl.isEnabled(gl.STENCIL_TEST);
		}
		set enabled(value: boolean) {
			const gl = this._gl
			if (value) {
				gl.enable(gl.STENCIL_TEST)
			} else {
				gl.disable(gl.STENCIL_TEST)
			}
		}
		enable() {
			this.enabled = true
		}
		disable() {
			this.enabled = false
		}

		// gl.getParameter(gl.STENCIL_WRITEMASK);
		// // 110101
		// gl.getParameter(gl.STENCIL_BACK_WRITEMASK);
		// // 110101
		// gl.getParameter(gl.STENCIL_BITS);
		// // 0
		/**
		 * https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/stencilMask
		 * 0x00~0xFF
		 **/
		get writeMask(): GLuint {
			const gl = this._gl
			return gl.getParameter(gl.STENCIL_WRITEMASK)
		}
		set writeMask(mask: GLuint) {
			const gl = this._gl
			gl.stencilMask(mask)
		}

		protected _readMask: GLuint = 0xFF
		protected _ref: GLuint = 0
		protected _pass: GLenum
		/**
		 * https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/stencilFunc
		 */
		set filter({ pass, ref, readMask }: { pass: StencilPassFunc, ref: GLuint, readMask: GLuint }) {
			const gl = this._gl
			this._readMask = readMask != undefined ? readMask : this._readMask
			this._ref = ref != undefined ? ref : this._ref
			this._pass = pass != undefined ? StencilPassFuncMap[pass] : this._pass
			gl.stencilFunc(this._pass, this._ref, this._readMask)
		}
		get pass(): StencilPassFunc {
			const gl = this._gl
			const value = gl.getParameter(gl.STENCIL_FUNC)
			return _rStencilPassFuncMap[value]
		}
		get ref(): GLuint {
			const gl = this._gl
			return gl.getParameter(gl.STENCIL_REF);
		}
		get readMask(): GLuint {
			const gl = this._gl
			return gl.getParameter(gl.STENCIL_VALUE_MASK);
		}

		protected _fail: GLenum = WebGLRC.KEEP
		protected _zfail: GLenum = WebGLRC.KEEP
		protected _zpass: GLenum = WebGLRC.KEEP
		/**
		 * https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/stencilOp
		 */
		set onPassOp({ sfail, zfail, zpass }: { sfail: StencilPassOp, zfail: StencilPassOp, zpass: StencilPassOp }) {
			this._fail = StencilPassOpMap[sfail != undefined ? sfail : this._fail]
			this._zfail = StencilPassOpMap[zfail != undefined ? zfail : this._zfail]
			this._zpass = StencilPassOpMap[zpass != undefined ? zpass : this._zpass]
			const gl = this._gl
			gl.stencilOp(this._fail, this._zfail, this._zpass)
		}

		get sfail(): GLenum {
			const gl = this._gl
			return gl.getParameter(gl.STENCIL_FAIL);
		}
		get zfail(): GLenum {
			const gl = this._gl
			return gl.getParameter(gl.STENCIL_PASS_DEPTH_FAIL);
		}
		get zpass(): GLenum {
			const gl = this._gl
			return gl.getParameter(gl.STENCIL_PASS_DEPTH_PASS);
		}

	}

	export enum CullFaceMode {
		FRONT = WebGLRC.FRONT,
		BACK = WebGLRC.BACK,
		FRONT_AND_BACK = WebGLRC.FRONT_AND_BACK,
	}

	export enum FrontFaceMode {
		/** 顺时针 */
		CW = WebGLRC.CW,
		/** 逆时针 */
		CCW = WebGLRC.CCW,
	}

	type boolean4 = Vec4<boolean>
	export class Utils {
		_gl: WebGLRC

		constructor() {
			this.blend = new Blend(this._gl)
			this.stencil = new StencilProcess(this._gl)
		}

		blend: Blend
		stencil: StencilProcess

		/** red, green, blue, alpha */
		set colorMask([red, green, blue, alpha]: boolean4) {
			const gl = this._gl
			gl.colorMask(red, green, blue, alpha)
		}

		get colorMask(): boolean4 {
			const gl = this._gl
			return gl.getParameter(gl.COLOR_WRITEMASK)
		}

		/** 渲染剔除 */
		set cullFace(mode: CullFaceMode) {
			const gl = this._gl
			gl.cullFace(mode)
		}

		/** 指定顺时针是正面还是逆时针是正面 */
		set frontFace(mode: FrontFaceMode) {
			const gl = this._gl
			gl.frontFace(mode)
		}

		/** 设置是否启用写入深度缓冲。 */
		set depthMask(enable: boolean) {
			const gl = this._gl
			gl.depthMask(enable)
		}

		get depthMask(): boolean {
			const gl = this._gl
			return gl.getParameter(gl.DEPTH_WRITEMASK)
		}

		/**
		 * https://blog.csdn.net/lysc_forever/article/details/13614449
		 */
		set depthRange({ zNear, zFar }: { zNear: GLclampf, zFar: GLclampf }) {
			const gl = this._gl
			gl.depthRange(zNear, zFar)
		}

		get depthRange(): { zNear: GLclampf, zFar: GLclampf } {
			const gl = this._gl
			const [zNear, zFar] = gl.getParameter(gl.DEPTH_RANGE)
			return { zNear, zFar }
		}

		/** the WebGL API sets the line width of rasterized lines. */
		set lineWidth(width: GLfloat) {
			const gl = this._gl
			gl.lineWidth(width)
		}

		get lineWidth(): GLfloat {
			const gl = this._gl
			return gl.getParameter(gl.LINE_WIDTH)
		}

		get lineWidthRange(): Float32Array {
			const gl = this._gl
			return gl.getParameter(gl.ALIASED_LINE_WIDTH_RANGE);
		}

		/**
		 * https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/readPixels
		 * @param region 
		 * @param format 
		 * @param type 
		 * @param pixels 
		 * @param dstOffset 
		 */
		copyFrameBuffer(region: Rect, format: GLenum, type: GLenum, pixels: ArrayBufferView | null, dstOffset: GLuint) {
			const gl = this._gl
			if (gl.sversion >= '2') {
				if (dstOffset) {
					// return gl.readPixels(region.x,region.y,region.width,region.height,format,type,pixels,dstOffset);
					return null
				} else {
					return gl.readPixels(region.x, region.y, region.width, region.height, format, type, pixels);
				}
			} else {
				assert(dstOffset == undefined)
				return gl.readPixels(region.x, region.y, region.width, region.height, format, type, pixels);
			}
		}

		/**
		 * https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/getError
		 */
		getError(): GLenum {
			const gl = this._gl
			return gl.getError()
		}

		// 发送完指令退出阻塞
		// glFlush()

		// 发送完指令并直到显卡完成所有指令后才退出阻塞
		// 例如屏幕截图会需要
		// glFinish()

		// https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/getError
		// gl.getError();

		// enables a WebGL extension.
		// gl.getExtension(name);

		// gl.getSupportedExtensions();

		// https://developer.mozilla.org/en-US/docs/Web/API/WebGLShaderPrecisionFormat
		// 获取不同着色器中每种数据类型精度
		// getShaderPrecisionFormat

		// https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API
		// https://www.jianshu.com/p/0b66c00d7073
		// WEBGL 用于通用计算
		// WebGLTransformFeedback

		// https://developer.mozilla.org/en-US/docs/Web/API/WebGLVertexArrayObject
		// WebGLVertexArrayObject
	}
}
