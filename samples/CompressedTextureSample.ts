namespace test_webglsample {
	export function testCompressedTextureSample() {
		// 坐标转换规则
		let vSource = `
// #$predeclare
void main(void){
	vColor        = color;
	vTextureCoord = textureCoord;
	gl_Position   = mvpMatrix * vec4(position, 1.0);
}
`

		// 颜色合成规则
		let sSource = `
// #$predeclare
void main(void){
	vec4 sampledColor0 = texture(texture0, vTextureCoord);
	vec4 sampledColor1 = texture(texture1, vTextureCoord);
	fragColor   = vec4(vColor.rgb,light[3][1]) * blendMultiply(sampledColor0, sampledColor1);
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

		let draw = () => {
			let c: HTMLCanvasElement = <HTMLCanvasElement>document.getElementById('canvas')
			c.width = 300
			c.height = 300
			let glcc = ogl.getGLContext(c)
			let unit0 = 0
			let unit1 = 1

			// 初始化画板
			let gl = new ogl.GLConcept(glcc)
			let context = gl.RenderContext({
				color: ogl.cc4b(0.0, 0.0, 0.0, 1.0),
				depth: 1.0
			})
			gl.resetContext(context)

			// 初始化渲染程序
			class VDeclare extends ogl.SourceDeclear {
				position = gl.Vertex(vin, vec3)
				color = gl.Vertex(vin, vec4)
				textureCoord = gl.Vertex(vin, vec2)

				mvpMatrix = gl.VMatrix(uniform, mat4)

				protected vColor = gl.VInner(vout, vec4)
				protected vTextureCoord = gl.VInner(vout, vec2)
			}
			class SDeclare extends ogl.SourceDeclear {
				'light[4]' = gl.VValue(uniform, vec2)
				texture0 = gl.Sampler(uniform, sampler2D)
				texture1 = gl.Sampler(uniform, sampler2D)

				protected fragColor = gl.VInner(vout, vec4)
				protected vColor = gl.VInner(vin, vec4)
				protected vTextureCoord = gl.VInner(vin, vec2)
			}

			let vshader = gl.VertexShader(vSource, gl.def(VDeclare))
			let fshader = gl.FragmentShader(sSource, gl.def(SDeclare))
			fshader.attachLibFunc(ogl.blendfuncs.multiply)
			let program = gl.SourceProgram([vshader, fshader])
			program.use()

			// 获取声明
			let vdeclare = program.getDeclare(vshader)
			let attrPosition = vdeclare.position
			let attrColor = vdeclare.color
			let attrTextureCoord = vdeclare.textureCoord
			let uniMVPMatrix = vdeclare.mvpMatrix

			let fdeclare = program.getDeclare(fshader)
			let uniTexture0 = fdeclare.texture0
			uniTexture0.unit = gl.textureUnits[unit0]
			let uniTexture1 = fdeclare.texture1
			uniTexture1.unit = gl.textureUnits[unit1]
			let light = fdeclare["light[4]"]
			light.upload([0.1, 0.5, 0.5, 0.1, 0.2, 0.4, 0.5, 1.0])

			// 定义初始数据
			// 形状参与顶点
			const vertexPosition = [
				-1, 1, 0.0,
				1, 1, 0.0,
				-1, -1, 0.0,
				1, -1, 0.0,
				1, -1, 0.0,
			]
			// 形状绘制索引
			const indexdata = [
				0, 1, 2,
				4, 2, 1,
			];
			// 基色
			const vertexColor = [
				1.0, 1.0, 1.0, 1.0,
				1.0, 1.0, 1.0, 1.0,
				1.0, 1.0, 1.0, 1.0,
				1.0, 1.0, 1.0, 1.0,
				1.0, 1.0, 1.0, 1.0,
			];
			// 纹理映射
			const textureCoord = [
				0.0, 0.0,
				1.0, 0.0,
				0.0, 1.0,
				1.0, 0.0,
				1.0, 1.0,
			];

			{
				// 定义缓冲
				let vbuffer = gl.VertexBuffer(vertexPosition)
				attrPosition.enable()
				attrPosition.upload(vbuffer, format3)
			}
			{
				let vbufferColor = gl.VertexBuffer(vertexColor)
				attrColor.enable()
				attrColor.upload(vbufferColor, format4)
			}
			{
				let vbufferTextureCoord = gl.VertexBuffer(textureCoord)
				attrTextureCoord.enable()
				attrTextureCoord.upload(vbufferTextureCoord, format2)
			}
			{
				let ibuffer = gl.ElementBuffer(indexdata)
				ibuffer.use()
			}
			// 定义变换矩阵
			let mvpMatrix = new ogl.MVPMatrix()
			mvpMatrix.lookAt([0.0, 2.0, 5.0], [0, 0, 0], [0, 1, 0])
			mvpMatrix.perspective(45, c.width / c.height, 0.1, 100)
			uniMVPMatrix.upload(mvpMatrix)

			// // 绘制图元
			// glcc.drawElements(glcc.TRIANGLES, indexdata.length, glcc.UNSIGNED_SHORT, 0);

			let texture0 = gl.CompressedTexture()
			let texture1 = gl.VideoTexture()

			gl.textureUnits[unit0].targetTexture2D = texture0

			gl.textureUnits[unit1].targetTexture2D = texture1

			texture1.magfilter = "NEAREST"
			texture1.minfilter = "NEAREST"
			texture1.wrapS = "CLAMP_TO_EDGE"
			texture1.wrapT = "CLAMP_TO_EDGE"

			console.log("support", glcc.getSupportedExtensions())

			const thelper = new ogl.TextureHelper(gl)
			// thelper.loadFromImg(texture0, 'samples/images/texture1.png')
			thelper.loadFromCompressedImageData(texture0, 'samples/images/compressed/lensflare_BC3.ktx')
			// thelper.loadFromImg(texture1, 'samples/images/texture0.png')
			thelper.loadFromVideo(texture1, 'samples/videos/hello11.mp4')

			function animate() {
				requestAnimationFrame(animate)
				gl.resetContext(context)

				texture1.updateTexture()
				// 绘制图元
				mvpMatrix.rotateBy(1, [1, 1, 0])
				uniMVPMatrix.upload(mvpMatrix)
				glcc.drawElements(glcc.TRIANGLES, indexdata.length, glcc.UNSIGNED_SHORT, 0);
				// glcc.drawElements(glcc.TRIANGLES, 6, glcc.UNSIGNED_SHORT, 0);
				// glcc.getExtension("ANGLE_instanced_arrays").drawElementsInstancedANGLE(glcc.TRIANGLES,3,glcc.UNSIGNED_SHORT,0,4)

				// glcc.flush()
			}
			animate()
		}

		onload = draw
	}
}