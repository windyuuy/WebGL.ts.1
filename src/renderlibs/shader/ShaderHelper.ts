
namespace renderlib {
	export class ShaderHelper {
		_gl: ogl.GLConcept

		constructor(gl: ogl.GLConcept) {
			this._gl = gl
		}

		createBlinnPhonLight() {
			return createBlinnPhonProgram(this._gl)
		}
	}
}
