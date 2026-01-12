namespace test_webglsample {
	export function testDepthShadowSample() {
		// #region define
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
		// #endregion

		let createFrameBuffer = (c: HTMLCanvasElement, glcc: ogl.WebGLRC, gl: ogl.GLConcept) => {

			const fwidth = c.width
			const fheight = c.height
			const frameBuffer = gl.FrameBuffer()
			frameBuffer.use()

			glcc.viewport(0, 0, fwidth, fheight);

			const depthBuffer = gl.DepthTexture()
			depthBuffer.use()
			depthBuffer.assign(0, {
				// GL_DEPTH_COMPONENT, SHADOW_WIDTH, SHADOW_HEIGHT, 0, GL_DEPTH_COMPONENT, GL_FLOAT, NULL
				// internalformat: glcc.DEPTH_COMPONENT32F,
				width: fwidth,
				height: fheight,
				// format: glcc.DEPTH_COMPONENT,
				type: glcc.FLOAT,
			})
			depthBuffer.minfilter = "NEAREST"
			depthBuffer.magfilter = "NEAREST"
			// depthBuffer.wrapS = "REPEAT"
			// depthBuffer.wrapT = "REPEAT"
			// depthBuffer.assign(glcc.DEPTH_COMPONENT16, fwidth, fheight)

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

			frameBuffer.color0.port = atmTexture
			atmTexture.unuse()
			// frameBuffer.colorAtt(1).port = atmTexture2
			// atmTexture2.unuse()
			frameBuffer.depth.port = depthBuffer

			ogl.assert(frameBuffer.status == ogl.FrameBufferStatus.complete)

			depthBuffer.unuse()
			frameBuffer.unuse()

			return { frameBuffer, atmTexture, depthBuffer }

		}

		const createShaderProgram1 = (gl: ogl.GLConcept) => {

			// 坐标转换规则
			let vSource = `
// #$predeclare
void main(void){
	// vTextureCoord = textureCoord;
	gl_Position   = lightMatrix * vec4(position, 1.0);
}
`

			// 颜色合成规则
			let sSource = `
// #$predeclare
void main(void){
	// vec4 sampledColor0 = texture(texture0, vTextureCoord);
	// fragColor   = sampledColor0;
}
`

			// 初始化渲染程序
			class VDeclare extends ogl.SourceDeclear {
				position = gl.Vertex(vin, vec3)
				textureCoord = gl.Vertex(vin, vec2)

				mvpMatrix = gl.VMatrix(uniform, mat4)
				lightMatrix = gl.VMatrix(uniform, mat4)

				protected vTextureCoord = gl.VInner(vout, vec2)
			}
			class SDeclare extends ogl.SourceDeclear {
				precisions = {
					float: highp,
				}
				texture0 = gl.Sampler(uniform, sampler2D)

				protected fragColor = gl.VInner(vout, vec4)
				protected vTextureCoord = gl.VInner(vin, vec2)
			}

			let vshader = gl.VertexShader(vSource, gl.def(VDeclare))
			let fshader = gl.FragmentShader(sSource, gl.def(SDeclare))
			fshader.attachLibFunc(ogl.blendfuncs.multiply)
			let program = gl.SourceProgram([vshader, fshader])
			program.use()

			return { program, vshader, fshader }
		}

		const createShaderProgram2 = (gl: ogl.GLConcept) => {

			// 坐标转换规则
			let vSource = `
// #$predeclare
void main(void){
	vTextureCoord = textureCoord;
	// vLightCoord   = lightMatrix * vec4(position, 1.0);
	gl_Position   = mvpMatrix * vec4(position, 1.0);
	posLightSpace=lightMatrix * vec4(position, 1.0);
}
`

			// 颜色合成规则
			let sSource = `
// #$predeclare
void main(void){
	vec4 sampledColor0 = texture(texture0, vTextureCoord);

	vec3 projCoords = posLightSpace.xyz / posLightSpace.w;
	projCoords = projCoords*0.5 + 0.5;
	float closestDepth = texture(depthTexture, projCoords.xy).r;
	float currentDepth = projCoords.z;
	// 判断是否有阴影
	float shadow = (currentDepth-texelSize.x/1.414 > closestDepth)  ? 1.0 : 0.0;
	fragColor   = vec4(sampledColor0.xyz*(1.0-shadow*0.7),sampledColor0.w);
	// if(closestDepth<0.737){
	// 	fragColor=vec4(1.0,0.0,0.0,1.0);
	// }else{
	// 	fragColor=vec4(0.0,1.0,0.0,1.0);
	// }
	// fragColor=vec4(0.0,closestDepth,0.0,1.0);
}
`

			// 初始化渲染程序
			class VDeclare extends ogl.SourceDeclear {
				position = gl.Vertex(vin, vec3)
				textureCoord = gl.Vertex(vin, vec2)

				mvpMatrix = gl.VMatrix(uniform, mat4)
				lightMatrix = gl.VMatrix(uniform, mat4)

				protected vTextureCoord = gl.VInner(vout, vec2)
				protected vLightCoord = gl.VInner(vout, vec4)
				protected posLightSpace = gl.VInner(vout, vec4)
			}
			class SDeclare extends ogl.SourceDeclear {
				precisions = {
					float: highp,
				}
				texture0 = gl.Sampler(uniform, sampler2D)
				depthTexture = gl.Sampler(uniform, sampler2D)
				texelSize = gl.VValue(uniform, vec2)

				protected fragColor = gl.VInner(vout, vec4)
				protected vTextureCoord = gl.VInner(vin, vec2)
				protected vLightCoord = gl.VInner(vin, vec4)
				protected posLightSpace = gl.VInner(vin, vec4)
			}

			let vshader = gl.VertexShader(vSource, gl.def(VDeclare))
			let fshader = gl.FragmentShader(sSource, gl.def(SDeclare))
			fshader.attachLibFunc(ogl.blendfuncs.multiply)
			let program = gl.SourceProgram([vshader, fshader])
			program.use()

			return { program, vshader, fshader }
		}

		const createShape1 = () => {

			// 定义初始数据
			// 形状参与顶点
			const vertexPosition = [
				-0.5, 0.5, 0.0,
				0.5, 0.5, 0.0,
				-0.5, -0.5, 0.0,
				0.5, -0.5, 0.0,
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

			return {
				vertexPosition,
				indexdata,
				textureCoord,
			}
		}

		const uploadAttrs1 = (gl, { program, fshader, vshader }, shape) => {

			// 获取声明
			let vdeclare = program.getDeclare(vshader)
			let attrPosition = vdeclare.position
			let attrTextureCoord = vdeclare.textureCoord

			let fdeclare = program.getDeclare(fshader)
			let uniTexture0 = fdeclare.texture0
			uniTexture0.unit = gl.textureUnits[0]
			{
				// 定义缓冲
				let vbuffer = gl.VertexBuffer(shape.vertexPosition)
				attrPosition.enable()
				attrPosition.upload(vbuffer, format3)
			}
			{
				let vbufferTextureCoord = gl.VertexBuffer(shape.textureCoord)
				if (attrTextureCoord.isValid) {
					attrTextureCoord.enable()
					attrTextureCoord.upload(vbufferTextureCoord, format2)
				}
			}
			{
				let ibuffer = gl.ElementBuffer(shape.indexdata)
				ibuffer.use()
			}
		}

		let draw = async () => {
			let c: HTMLCanvasElement = <HTMLCanvasElement>document.getElementById('canvas')
			c.width = 500
			c.height = 500
			let glcc = ogl.getGLContext(c)
			let unit0 = 0

			console.log("support", glcc.getSupportedExtensions())

			// 初始化画板
			let gl = new ogl.GLConcept(glcc)
			let context = gl.RenderContext({
				color: ogl.cc4b(0.0, 0.0, 0.0, 1.0),
				depth: 1.0
			})
			glcc.enable(glcc.DEPTH_TEST)
			glcc.depthMask(true)

			let texture0 = gl.Texture()
			gl.textureUnits[unit0].targetTexture2D = texture0
			const thelper = new ogl.TextureHelper(gl)
			await thelper.loadFromImg(texture0, 'samples/images/texture1.png')

			const shader1 = createShaderProgram1(gl)
			const shader2 = createShaderProgram2(gl)
			let shape1 = createShape1()


			// 定义变换矩阵
			let mvpMatrix = new ogl.MVPMatrix()
			mvpMatrix.lookAt([-1, 0, 1], [0, 0, 0], [0, 0, 1])
			mvpMatrix.perspective(45, c.width / c.height, 0.5, 2)

			let lightMatrix = new ogl.MVPMatrix()
			lightMatrix.lookAt([0.0, -1, 1], [0, 0, 0], [0, 0, 1])
			lightMatrix.mMatrix = mvpMatrix.mMatrix
			// lightMatrix.perspective(45, c.width / c.height, 0.5, 2)
			lightMatrix.ortho(-1, 1, -1, 1, 0.5, 2)

			let { frameBuffer, atmTexture, depthBuffer } = createFrameBuffer(c, glcc, gl)

			const drawShapes = (shader) => {
				const { program, vshader, fshader } = shader
				program.use()
				uploadAttrs1(gl, shader, shape1)
				let vdeclare = program.getDeclare(vshader)
				let uniMVPMatrix = vdeclare.mvpMatrix
				let uniLightMatrix = vdeclare.lightMatrix
				gl.resetContext(context);
				mvpMatrix.moveTo([0, 0, -0.5]);
				uniLightMatrix && uniLightMatrix.upload(lightMatrix);
				uniMVPMatrix.upload(mvpMatrix);
				glcc.drawElements(glcc.TRIANGLES, shape1.indexdata.length, glcc.UNSIGNED_SHORT, 0);
				mvpMatrix.moveTo([0, 0, 0.15]);
				uniLightMatrix && uniLightMatrix.upload(lightMatrix);
				uniMVPMatrix.upload(mvpMatrix);
				glcc.drawElements(glcc.TRIANGLES, shape1.indexdata.length, glcc.UNSIGNED_SHORT, 0);
			}

			texture0.use()
			{
				frameBuffer.use()
				drawShapes(shader1);
				frameBuffer.unuse()
				// atmTexture.use()
			}

			depthBuffer.unuse()
			shader2.program.use()
			glcc.viewport(0, 0, c.width, c.height);
			{
				gl.textureUnits[0].targetTexture2D = texture0
				texture0.use()
				gl.textureUnits[1].targetTexture2D = depthBuffer
				depthBuffer.use()
				mvpMatrix.moveTo([0, 0, 0])

				let fdeclare = shader2.program.getDeclare(shader2.fshader)
				if (fdeclare.texelSize) {
					fdeclare.texelSize.upload([1 / 500, 1 / 500])
				}
				fdeclare.depthTexture.unit = gl.textureUnits[1]
				drawShapes(shader2)
			}
		}

		onload = draw
	}
}
