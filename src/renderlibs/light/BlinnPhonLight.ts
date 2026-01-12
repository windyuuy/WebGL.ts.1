
namespace renderlib {
	// 坐标转换规则
	let vSource = `
// #$predeclare
void main(void){
	vTextureCoord = aTextureCoord;
	vec4 wPosition=uLightMvpMatrix*vec4(aPosition,1.0);
	vec3 lightdir=normalize(uLightPos-wPosition.xyz);
	vec3 viewdir=normalize(uCameraPos-wPosition.xyz);
	vec3 hnormal=normalize(viewdir+lightdir);
	vec4 curNormal=uLightMvpMatrix*vec4(uNormal,0);
	vRate=dot(normalize(curNormal.xyz),hnormal);
	gl_Position   = uMvpMatrix * vec4(aPosition, 1.0);
}
`

	// 颜色合成规则
	let sSource = `
// #$predeclare
void main(void){
	vec4 sampledColor0 = texture(uTexture0, vTextureCoord);
	float spec = pow(max(vRate, 0.0),8.0);
	vFragColor   = sampledColor0 ;
	vFragColor.xyz*=spec;
}
`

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

	export function createBlinnPhonProgram(gl: ogl.GLConcept): SourceProgramBase {
		// 初始化渲染程序
		class VDeclare extends VertexDeclareBase {
			aPosition = gl.Vertex(vin, vec3)
			aTextureCoord = gl.Vertex(vin, vec2)
			aColor = gl.Vertex(vin, vec4)

			uMvpMatrix = gl.VMatrix(uniform, mat4)
			uLightMvpMatrix = gl.VMatrix(uniform, mat4)

			uLightPos = gl.VValue(uniform, vec3)
			uCameraPos = gl.VValue(uniform, vec3)
			uNormal = gl.VValue(uniform, vec3)

			protected vTextureCoord = gl.VInner(vout, vec2)
			protected vRate = gl.VInner(vout, vfloat)
		}
		class SDeclare extends FragmentDeclareBase {
			precisions = {
				float: highp,
			}
			uTexture0 = gl.Sampler(uniform, sampler2D)

			protected vFragColor = gl.VInner(vout, vec4)
			protected vTextureCoord = gl.VInner(vin, vec2)
			protected vRate = gl.VInner(vin, vfloat)
		}
		let vshader = gl.VertexShader(vSource, gl.def(VDeclare))
		let fshader = gl.FragmentShader(sSource, gl.def(SDeclare))
		fshader.attachLibFunc(ogl.blendfuncs.multiply)
		let program = gl.SourceProgram([vshader, fshader])

		return {
			program,
			vshader,
			fshader,
		}
	}
}
