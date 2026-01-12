namespace test_webglsample {
	export function testRenderOfflineSample() {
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

		// 坐标转换规则
		let vSource = `
// #$predeclare
void main(void){
	vTextureCoord = textureCoord;
	gl_Position   = mvpMatrix * vec4(position, 1.0);
}
`

		// 颜色合成规则
		let sSource = `
// #$predeclare
void main(void){
	vec4 sampledColor0 = texture(texture0, vTextureCoord);
	fragColor   = sampledColor0;
}
`

		let draw = async () => {
			let c: HTMLCanvasElement = <HTMLCanvasElement>document.getElementById('canvas')
			c.width = 300
			c.height = 300
			let glcc = ogl.getGLContext(c)
			let unit0 = 0

			console.log("support", glcc.getSupportedExtensions())

			// 初始化画板
			let gl = new ogl.GLConcept(glcc)
			let context = gl.RenderContext({
				color: ogl.cc4b(0.0, 0.0, 0.0, 1.0),
				depth: 1.0
			})

			// 初始化渲染程序
			class VDeclare extends ogl.SourceDeclear {
				position = gl.Vertex(vin, vec3)
				textureCoord = gl.Vertex(vin, vec2)

				mvpMatrix = gl.VMatrix(uniform, mat4)

				protected vTextureCoord = gl.VInner(vout, vec2)
			}
			class SDeclare extends ogl.SourceDeclear {
				texture0 = gl.Sampler(uniform, sampler2D)

				protected fragColor = gl.VInner(vout, vec4)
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
			let attrTextureCoord = vdeclare.textureCoord
			let uniMVPMatrix = vdeclare.mvpMatrix

			let fdeclare = program.getDeclare(fshader)
			let uniTexture0 = fdeclare.texture0
			uniTexture0.unit = gl.textureUnits[unit0]

			// 定义初始数据
			// 形状参与顶点
			const vertexPosition = [
				-1, 1, 0.0,
				1, 1, 0.0,
				-1, -1, 0.0,
				1, -1, 0.0,
			]
			// 形状绘制索引
			const indexdata = [
				0, 1, 2,
				3, 2, 1,
			];
			// 纹理映射
			const textureCoord = [
				0.0, 0.0,
				1.0, 0.0,
				0.0, 1.0,
				1.0, 1.0,
			];

			{
				// 定义缓冲
				let vbuffer = gl.VertexBuffer(vertexPosition)
				attrPosition.enable()
				attrPosition.upload(vbuffer, format3)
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

			const thelper = new ogl.TextureHelper(gl)
			let texture0 = gl.CompressedTexture()

			gl.textureUnits[unit0].targetTexture2D = texture0

			// thelper.loadFromImg(texture0, 'samples/images/texture1.png')
			// if(glcc.getExtension( 'WEBGL_compressed_texture_astc' )){
			// thelper.loadFromCompressedImageData(texture0,'samples/images/compressed/disturb_ASTC4x4.ktx')
			// thelper.loadFromCompressedImageData(texture0,'samples/images/compressed/lensflare_ASTC8x8.ktx')
			// }else if(glcc.getExtension( 'WEBGL_compressed_texture_etc1' )){
			// thelper.loadFromCompressedImageData(texture0,'samples/images/compressed/texture1.ktx')
			// }else{
			// thelper.loadFromCompressedImageData(texture0,'samples/images/compressed/lensflare_BC3.ktx')
			// }
			// thelper.loadFromImg(texture1, 'samples/images/texture0.png')

			const fwidth = 100
			const fheight = 100
			const frameBuffer = gl.FrameBuffer()
			frameBuffer.use()

			glcc.viewport(0, 0, fwidth, fheight);

			const depthBuffer = gl.RenderBuffer()
			depthBuffer.use()
			depthBuffer.assign(glcc.DEPTH_COMPONENT16, fwidth, fheight)

			const atmTexture = gl.Texture()
			atmTexture.use()
			atmTexture.assign(0, {
				width: fwidth, height: fheight,
			})
			atmTexture.wrapS = "CLAMP_TO_EDGE"
			atmTexture.wrapT = "CLAMP_TO_EDGE"
			atmTexture.magfilter = "LINEAR"
			atmTexture.minfilter = "LINEAR"

			const atmTexture2 = gl.Texture()
			atmTexture2.use()
			atmTexture2.assign(0, {
				width: fwidth, height: fheight,
			})
			atmTexture2.wrapS = "CLAMP_TO_EDGE"
			atmTexture2.wrapT = "CLAMP_TO_EDGE"
			atmTexture2.magfilter = "LINEAR"
			atmTexture2.minfilter = "LINEAR"

			// frameBuffer.setAttachment("color0",atmTexture)
			// frameBuffer.setAttachment("depth",depthBuffer)
			frameBuffer.color0.port = atmTexture
			atmTexture.unuse()
			frameBuffer.getColorAtt(1).port = atmTexture2
			atmTexture2.unuse()
			frameBuffer.depth.port = depthBuffer
			depthBuffer.unuse()

			ogl.assert(frameBuffer.status == ogl.FrameBufferStatus.complete)

			texture0.use()
			await thelper.loadFromCompressedImageData(texture0, 'samples/images/compressed/lensflare_BC3.ktx', () => {
				gl.resetContext(context)
				uniMVPMatrix.upload(mvpMatrix)
				glcc.drawElements(glcc.TRIANGLES, indexdata.length, glcc.UNSIGNED_SHORT, 0);

				frameBuffer.unuse()

				atmTexture2.use()

			})


			function animate() {
				requestAnimationFrame(animate)
				gl.resetContext(context)

				// 绘制图元
				mvpMatrix.rotateBy(1, [1, 1, 0])

				uniMVPMatrix.upload(mvpMatrix)
				glcc.drawElements(glcc.TRIANGLES, indexdata.length, glcc.UNSIGNED_SHORT, 0);
			}
			animate()

		}

		onload = draw
	}
}
