/// <reference path="../Export.ts" />
/// <reference path="../UWebGLAPI.d.ts" />

namespace ogl {

	export enum glTestKeys {
		DEPTH_TEST = WebGLRC.DEPTH_TEST,
		CULL_FACE = WebGLRC.CULL_FACE,
	}
	export class DrawSwtich {
		protected _gl: WebGLRC
		protected _testKey: number

		constructor(gl: WebGLRC) {
			this._gl = gl
		}

		enable() {
			this._gl.enable(this._testKey)
		}

		disable() {
			this._gl.disable(this._testKey)
		}
	}

	export type SwitchMapKey = '>' | '>=' | '==' | '<=' | '<' | '~' | '!'
	export const switchmap = {
		'>': WebGLRC.GREATER,
		'>=': WebGLRC.GEQUAL,
		'==': WebGLRC.EQUAL,
		'<=': WebGLRC.LEQUAL,
		'<': WebGLRC.LESS,
		'~': WebGLRC.ALWAYS,
		'!': WebGLRC.NEVER,
	}
	export class DepthSwitch extends DrawSwtich {
		protected _testKey = glTestKeys.DEPTH_TEST

		setMode(key: SwitchMapKey = '<') {
			let gl = this._gl
			let mode: number = switchmap[key]
			gl.depthFunc(mode)
		}
	}

	export class CullFaceSwitch extends DrawSwtich {
		protected _testKey = glTestKeys.CULL_FACE

		set rotateDir(dir: boolean) {
			let gl = this._gl
			if (dir) {
				gl.cullFace(gl.CW)
			} else {
				gl.cullFace(gl.CCW)
			}
		}
	}
}