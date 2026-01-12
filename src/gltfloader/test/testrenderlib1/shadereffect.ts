let vSource = `
// #$predeclare
void main(void){
gl_Position   = mvpMatrix * vec4(position, 1.0);
#if USE_TEXTURE
	vTextureCoord = textureCoord;
#else
	// vColor        = vec4(1.0,0.0,0.0,1.0);
	vColor        = color;
#endif
}
`

let sSource = `
// #$predeclare
void main(void){
#if USE_TEXTURE
	vec4 smpColor0 = texture(texture0, vTextureCoord);
	// vec4 smpColor1 = texture(texture1, vTextureCoord);
	// fragColor   = blendMultiply(smpColor0, smpColor1);
	fragColor=smpColor0;
#else
	fragColor   = vColor;
#endif
}
`

const attribute = ogl.attribute
const vin = ogl.vin
const vout = ogl.vout
const uniform = ogl.uniform
const precision = ogl.precision
const varying = ogl.varying
const vfloat = ogl.vfloat
const vec3 = ogl.vec3
const vec4 = ogl.vec4
const mat4 = ogl.mat4
const vec2 = ogl.vec2
const sampler2D = ogl.sampler2D
const highp = ogl.highp
const invariant = ogl.invariant

type attribute = ogl.attribute
type vin = ogl.vin
type vout = ogl.vout
type uniform = ogl.uniform
type precision = ogl.precision
type varying = ogl.varying
type vfloat = ogl.vfloat
type vec3 = ogl.vec3
type vec4 = ogl.vec4
type mat4 = ogl.mat4
type vec2 = ogl.vec2
type sampler2D = ogl.sampler2D
type highp = ogl.highp
type invariant = ogl.invariant

const format4 = new ogl.VertexFormat(4)
const format3 = new ogl.VertexFormat(3)
const format2 = new ogl.VertexFormat(2)

namespace testrenderlib {
	// 初始化渲染程序
	class VDeclare extends ogl.SourceDeclear {
		position: ogl.Vertex<vin, vec3>
		color: ogl.VValue<uniform, vec4>
		textureCoord: ogl.Vertex<vin, vec2>

		mvpMatrix: ogl.VMatrix<uniform, mat4>

		protected vColor: ogl.VInner<vout, vec4>
		protected vTextureCoord: ogl.VInner<vout, vec2>
	}
	class SDeclare extends ogl.SourceDeclear {
		version = [300, 'es']
		'light': ogl.VValue<uniform, vec2>
		texture0: ogl.Sampler<uniform, sampler2D>
		texture1: ogl.Sampler<uniform, sampler2D>

		protected fragColor: ogl.VInner<vout, vec4>
		protected vColor: ogl.VInner<vin, vec4>
		protected vTextureCoord: ogl.VInner<vin, vec2>
	}

	export const createRenderProgram = (gl: ogl.GLConcept) => {

		const predefs = {
			// 若此处 USE_TEXTURE=0，那么会因为 texture0 未被使用，导致编译优化，去除texture0，导致 texture0 获取到id为-1，进一步会导致 index out of range 错误等
			USE_TEXTURE: 1,
		}
		// 初始化渲染程序
		class TVDeclare extends VDeclare {
			predefs = predefs
			position = gl.Vertex(vin, vec3)
			color = gl.VValue(uniform, vec4)
			textureCoord = gl.Vertex(vin, vec2)

			mvpMatrix = gl.VMatrix(uniform, mat4)

			protected vColor = gl.VInner(vout, vec4)
			protected vTextureCoord = gl.VInner(vout, vec2)
		}
		class TSDeclare extends SDeclare {
			predefs = predefs
			precisions = {
				float: highp,
			}
			version = [300, 'es']
			'light' = gl.VValue(uniform, vec2)
			texture0 = gl.Sampler(uniform, sampler2D)
			texture1 = gl.Sampler(uniform, sampler2D)

			protected fragColor = gl.VInner(vout, vec4)
			protected vColor = gl.VInner(vin, vec4)
			protected vTextureCoord = gl.VInner(vin, vec2)
		}

		let vshader = gl.VertexShader(vSource, gl.def(TVDeclare)) as ogl.SourceShader<VDeclare>
		let fshader = gl.FragmentShader(sSource, gl.def(TSDeclare)) as ogl.SourceShader<SDeclare>
		fshader.attachLibFunc(ogl.blendfuncs.multiply)
		let program = gl.SourceProgram([vshader, fshader])

		return { predefs, vshader, fshader, program, }
	}
}
