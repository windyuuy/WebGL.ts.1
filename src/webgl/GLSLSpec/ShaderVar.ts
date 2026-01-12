namespace ogl {
	export type VarDecorator = glAttribute<any>

	export class VarNoneDeco extends glAttribute<"none">{

	}
	export class VarPrecision extends glAttribute<"precision">{

	}
	export class VarInvariant extends glAttribute<"invariant">{

	}
	export class VarStorage<T> extends glAttribute<T>{

	}
	export class VarParameter extends glAttribute<"parameter">{

	}
	export const varnonedeco = new VarNoneDeco('')
	export const invariant = new VarInvariant('invariant')
	export const coherent = new VarParameter('coherent')
	export const volatile = new VarParameter('volatile')
	export const restrict = new VarParameter('restrict')
	export const readonly = new VarParameter('readonly')
	export const writeonly = new VarParameter('writeonly')
	export const precision = new VarParameter('precision')
	export const attribute = new VarStorage<number>('attribute')
	export const vin = new VarStorage<number>('in')
	export const uniform = new VarStorage<WebGLUniformLocation>('uniform')
	export const varying = new VarStorage<Symbol>('varying')
	export const vout = new VarStorage<Symbol>('out')
	export const vconst = new VarStorage('const')
	export const vnone = new VarStorage('none')
	export const highp = new VarPrecision('highp')
	export const mediump = new VarPrecision('mediump')
	export const lowp = new VarPrecision('lowp')

	export type varnonedeco = typeof varnonedeco
	export type invariant = typeof invariant
	export type coherent = typeof coherent
	export type volatile = typeof volatile
	export type restrict = typeof restrict
	export type readonly = typeof readonly
	export type writeonly = typeof writeonly
	export type precision = typeof precision
	export type attribute = typeof attribute
	export type vin = typeof vin
	export type uniform = typeof uniform
	export type varying = typeof varying
	export type vout = typeof vout
	export type vconst = typeof vconst
	export type vnone = typeof vnone
	export type highp = typeof highp
	export type mediump = typeof mediump
	export type lowp = typeof lowp

	export class VarDeclare<F extends glAttribute<any>, T>{
		_attrType: F
		_valueType: T
		_varDecorators: VarDecorator[]
		constructor(a: F, b: T, decos: VarDecorator[] = []) {
			this._attrType = a
			this._valueType = b
			this._varDecorators = decos.concat([])
		}

		attr: number | WebGLUniformLocation

		protected _gl: WebGLRC
		set gl(value: WebGLRC) {
			this._gl = value
		}

		setAttr(program: WebGLProgram, value: string) {
			let name = value.match(/[a-zA-Z_][a-zA-Z_0-9]*/)![0]
			if (this._attrType == attribute || this._attrType == vin || this._attrType == vout) {
				this.attr = this._gl.getAttribLocation(program, name)
			} else if (this._attrType == uniform) {
				this.attr = this._gl.getUniformLocation(program, name)!
			}
			if (this.attr == null) {
				console.warn(`invalid attr<${name}:${value}> to get from shader program`)
			}
			assert(this.attr == null || typeof (this.attr) == 'number' || this.attr instanceof WebGLUniformLocation, `invalid attr<${this.attr}> got for attr<${name}:${value}>`)
		}
	}
}
