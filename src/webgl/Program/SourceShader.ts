namespace ogl {
	export type SourceShaderParams<T extends SourceDeclear> = { Declare?: new () => T, declares?: T, stype: _ShaderType, source?: string }
	export class SourceShader<T extends SourceDeclear> extends Shader {
		protected _declares: T
		protected _originSource: string = ''
		constructor(gl: WebGLRC, params: SourceShaderParams<T>) {
			super(gl, { stype: params.stype, source: params.source! })
			this.attachSource(params.source!)

			this.attachDelare(params)

			if (params.declares) {
				const declares = params.declares
				if (declares.precisions) {
					let precisions = declares.precisions
					for (let key in precisions) {
						let p = precisions[key]
						this.attachPrecision(p, key as any)
					}
				}
				// this.attachPrecision(highp, "float")
				if (declares.version) {
					let version = declares.version
					this.attachVersion(version[0] as number, version[1] as any)
				} else {
					if (gl.sversion >= '2') {
						this.attachVersion(300, "es")
					} else {
						this.attachVersion(100, "es")
					}
				}
				if (declares.predefs) {
					this._predefs = declares.predefs
				}
			}
		}

		update() {
			if (!this._sourceDirty) {
				return
			}

			let declaresCodelines
			{
				let declares = this._declares
				let codelines: string[] = []
				for (let key in declares) {
					let value = declares[key]
					if (value instanceof VarDeclare) {
						let invariant = value._varDecorators.filter(info => info instanceof VarInvariant).pop() || varnonedeco
						let parameter = value._varDecorators.filter(info => info instanceof VarParameter).pop() || varnonedeco
						let precision = value._varDecorators.filter(info => info instanceof VarPrecision).pop() || varnonedeco
						let declareline = `${invariant.name} ${value._attrType.name} ${parameter.name} ${precision.name} ${value._valueType.name} ${key};`
						codelines.push(declareline.trim())
					}
				}
				declaresCodelines = codelines.join('\n')
				// console.log('declaresCodelines:\n',codeline)
			}

			let libfunc = this._libfuncs.join('\n')

			// let precisionCodelines=this._precisions.join('\n')
			let precisionCodelines
			{
				let codelines: string[] = []
				for (let key in this._precisions) {
					const value = this._precisions[key]
					codelines.push(`precision ${value.name} ${key};`)
				}
				precisionCodelines = codelines.join('\n')
			}

			let predefLines: string = ''
			{
				let codelines: string[] = []
				for (let key in this._predefs) {
					codelines.push(`#define ${key} ${this._predefs[key]}`)
				}
				predefLines = codelines.join('\n')
			}

			this._source = `${this._sourceVersion}\n`
				+ `${predefLines}\n`
				+ `${precisionCodelines}\n`
				+ this._originSource.replace('// #$predeclare', `
					// #$predeclare_begin\n
					${declaresCodelines}\n
					${libfunc}\n
					// #$predeclare_end\n
				`)

			super.update()
		}

		_predefs: { [key: string]: string | number | boolean } = {}

		_libfuncs: string[] = []
		attachLibFunc(libfunc: string) {
			this._sourceDirty = true
			this._libfuncs.push(libfunc)
			return this
		}

		_precisions: { [key: string]: VarPrecision } = {}
		attachPrecision(precision: VarPrecision, vtype: "float" | "int" | "sampler2D" | "samplerCube") {
			this._precisions[vtype] = precision
		}

		_sourceVersion: string = ''
		attachVersion(version: number, stype: 'es' | '') {
			this._sourceVersion = `#version ${version} ${stype}`
		}

		attachSource(source: string) {
			this._originSource = source
		}

		attachDelare(params: SourceShaderParams<T>) {
			let gl = this._gl
			{
				let declares: T
				if (params.declares) {
					declares = params.declares
					declares._gl = gl
				} else if (params.Declare) {
					let Declare = params.Declare
					declares = new Declare()
					declares._gl = gl
				} else {
					declares = <T>new SourceDeclear(gl)
					assert(!!declares, 'invalid source declear input')
				}
				this._declares = declares
			}
		}

		get Declare(): T {
			return this._declares
		}
	}
}
