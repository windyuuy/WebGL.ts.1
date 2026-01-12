
namespace renderlib {

	const attribute = ogl.attribute
	const vin = ogl.vin
	const vout = ogl.vout
	const uniform = ogl.uniform
	const varying = ogl.varying
	const vfloat = ogl.vfloat
	const vec3 = ogl.vec3
	const vec4 = ogl.vec4
	const mat4 = ogl.mat4
	const vec2 = ogl.vec2
	const sampler2D = ogl.sampler2D
	const highp = ogl.highp
	const invariant = ogl.invariant

	const format4 = new ogl.VertexFormat(4)
	const format3 = new ogl.VertexFormat(3)
	const format2 = new ogl.VertexFormat(2)

	let gl: ogl.GLConcept
	export class VertexDeclareBase extends ogl.SourceDeclear {
		aPosition: ogl.Vertex<typeof vin, typeof vec3>
		aTextureCoord: ogl.Vertex<typeof vin, typeof vec2>
		aColor: ogl.Vertex<typeof vin, typeof vec4>

		uMvpMatrix: ogl.VMatrix<typeof uniform, typeof mat4>
		uLightMvpMatrix: ogl.VMatrix<typeof uniform, typeof mat4>

		uVMatrix: ogl.VMatrix<typeof uniform, typeof mat4>
		uLightPos: ogl.VValue<typeof uniform, typeof vec3>
		uCameraPos: ogl.VValue<typeof uniform, typeof vec3>
		uNormal: ogl.VValue<typeof uniform, typeof vec3>

		protected vTextureCoord: ogl.VInner<typeof vout, typeof vec2>
	}

	export class FragmentDeclareBase extends ogl.SourceDeclear {
		precisions = {
			float: highp,
		}

		uTexture0: ogl.Sampler<typeof uniform, ogl.glValueType>

		protected fragColor: ogl.VInner<typeof vout, typeof vec4>
		protected vTextureCoord: ogl.VInner<typeof vin, typeof vec2>
		protected vRate: ogl.VInner<typeof vin, typeof vfloat>
	}

	export interface SourceProgramBase {
		program: ogl.SourceProgram,
		vshader: ogl.SourceShader<VertexDeclareBase>,
		fshader: ogl.SourceShader<FragmentDeclareBase>,
	}
}
