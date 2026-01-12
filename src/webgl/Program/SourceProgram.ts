namespace ogl {
	export class SourceProgram extends Program {
		constructor(gl: WebGLRC, shaders: Shader[]) {
			super(gl, shaders)
			this.updateDeclares(shaders)
		}

		protected _declaresMap: { [key: number]: SourceDeclear } = {}
		updateDeclares(shaders: Shader[]) {
			for (let shader of shaders) {
				if (shader instanceof SourceShader) {
					this.updateDeclare(shader)
				}
			}
		}
		updateDeclare<T extends SourceDeclear>(shader: SourceShader<T>) {
			let declares = shader.Declare
			let bindDeclares = <T>{}
			for (let key in declares) {
				const value = declares[key]
				if (value instanceof VarDeclare) {
					let newValue = new VarDeclare(value._attrType, value._valueType, value._varDecorators)
					for (let name in value) {
						newValue[name] = value[name]
					}
					newValue.gl = this._gl
					newValue.setAttr(this._program, key)
					newValue['__proto__'] = value['__proto__']
					bindDeclares[key] = <any>newValue
				}
			}
			this._declaresMap[shader._stypeRaw] = bindDeclares
		}

		getDeclare<T extends SourceDeclear>(shader: _ShaderType | SourceShader<T>): T {
			// return shader.Declare
			if (typeof (shader) == 'string') {
				return <T>this._declaresMap[shader]
			} else if (typeof (shader) == 'number') {
				return <T>this._declaresMap[shader]
			}
			return <T>this._declaresMap[shader._stypeRaw]
		}
	}
}
