namespace ogl {
	export class SourceDeclear {
		// attribute vec3 position;
		// position=new Vertex(attribute,vec3)
		_gl: WebGLRC
		predefs: { [key: string]: string | number | boolean }
		version: (number | string)[] = [300, 'es']
		precisions: { [key: string]: VarPrecision }
		constructor(gl: WebGLRC) {
			this._gl = gl
			if (gl.sversion >= '2') {
				this.version = [300, 'es']
			} else {
				this.version = [100, 'es']
			}
			// for(let key in this){
			// 	let value=this[key]
			// 	if(value instanceof VarDeclare){
			// 		value.attr=
			// 	}
			// }
		}
	}
}