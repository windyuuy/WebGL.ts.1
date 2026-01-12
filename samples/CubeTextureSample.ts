namespace test_webglsample {
	export function testCubeTextureSample() {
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
		const samplerCube = ogl.samplerCube
		const highp = ogl.highp
		const mediump = ogl.mediump
		const invariant = ogl.invariant

		const format4 = new ogl.VertexFormat(4)
		const format3 = new ogl.VertexFormat(3)
		const format2 = new ogl.VertexFormat(2)

		// 坐标转换规则
		let vSource = `
// #$predeclare
void main(void){
	// vTextureCoord = textureCoord;
	vPosition=position;
	gl_Position   = mvpMatrix * vec4(position, 1);
}
`

		// 颜色合成规则
		let sSource = `
// #$predeclare
void main(void){
	mat4 rotate=mat4(
		1,0,0,0,
		0,cos(th),sin(th),0,
		0,-sin(th),cos(th),0,
		0,0,0,1
		)*mat4(
		cos(th2),0,sin(th2),0,
		-sin(th2),0,cos(th2),0,
		0,1,0,0,
		0,0,0,1
		);
	vec4 newPos=vec4(vPosition,1.0)*rotate;
	vec4 sampledColor0 = texture(texture0, newPos.xyz);
	fragColor   = sampledColor0;
}
`

		let draw = async () => {
			let c: HTMLCanvasElement = <HTMLCanvasElement>document.getElementById('canvas')
			c.width = 600
			c.height = 500
			let glcc = ogl.getGLContext(c)
			let unit0 = 0

			console.log("support", glcc.getSupportedExtensions())

			// 初始化画板
			let gl = new ogl.GLConcept(glcc)
			let context = gl.RenderContext({
				color: ogl.cc4b(0.0, 0.0, 0.0, 1.0),
				depth: 1.0,
			})
			glcc.enable(glcc.CULL_FACE)
			glcc.cullFace(glcc.BACK)
			gl.resetContext(context)

			// 初始化渲染程序
			class VDeclare extends ogl.SourceDeclear {
				position = gl.Vertex(vin, vec3)
				vPosition = gl.Vertex(vout, vec3)
				// textureCoord = gl.Vertex(vin, vec2)

				mvpMatrix = gl.VMatrix(uniform, mat4)

				// protected vTextureCoord = gl.VInner(vout, vec2)
			}
			class SDeclare extends ogl.SourceDeclear {
				precisions = {
					float: highp,
				}
				vPosition = gl.Vertex(vin, vec3)
				texture0 = gl.Sampler(uniform, samplerCube)
				distance = gl.VValue(uniform, vfloat)
				th = gl.VValue(uniform, vfloat)
				th2 = gl.VValue(uniform, vfloat)

				protected fragColor = gl.VInner(vout, vec4)
				// protected vTextureCoord = gl.VInner(vin, vec2)
			}

			let vshader = gl.VertexShader(vSource, gl.def(VDeclare))
			let fshader = gl.FragmentShader(sSource, gl.def(SDeclare))
			let program = gl.SourceProgram([vshader, fshader])
			program.use()

			// 获取声明
			let vdeclare = program.getDeclare(vshader)
			let attrPosition = vdeclare.position
			// let attrTextureCoord = vdeclare.textureCoord
			let uniMVPMatrix = vdeclare.mvpMatrix

			let fdeclare = program.getDeclare(fshader)
			let uniTexture0 = fdeclare.texture0
			uniTexture0.unit = gl.textureUnits[unit0]
			let uniDistance = fdeclare.distance
			let uniTh = fdeclare.th
			let uniTh2 = fdeclare.th2

			// 定义初始数据
			// 形状参与顶点
			const vertexPosition = [
				1, 1, 1,
				-1, 1, 1,
				-1, -1, 1,
				1, -1, 1,
				1, 1, -1,
				-1, 1, -1,
				-1, -1, -1,
				1, -1, -1,
			]
			// 形状绘制索引
			const indexdata = [
				1, 0, 2,
				3, 2, 0,
				2, 6, 1,
				5, 1, 6,
				5, 6, 4,
				7, 4, 6,
				7, 3, 4,
				0, 4, 3,
				2, 3, 6,
				7, 6, 3,
				0, 1, 4,
				5, 4, 1,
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
			// {
			// 	let vbufferTextureCoord = gl.VertexBuffer(textureCoord)
			// 	attrTextureCoord.enable()
			// 	attrTextureCoord.upload(vbufferTextureCoord, format2)
			// }
			{
				let ibuffer = gl.ElementBuffer(indexdata)
				ibuffer.use()
			}
			// 定义变换矩阵
			let mvpMatrix = new ogl.MVPMatrix()
			mvpMatrix.lookAt([0.0, 2.0, 5.0], [0, 0, 0], [0, 1, 0])
			mvpMatrix.perspective(45, c.width / c.height, 0.1, 100)
			{
				let ov = mvpMatrix.vMatrix
				ov[3] = 0
				ov[3 + 4] = 0
				ov[3 + 8] = 0
				ov[12] = 0
				ov[13] = 0
				ov[14] = 0
				ov[15] = 1
			}
			uniMVPMatrix.upload(mvpMatrix)


			const thelper = new ogl.TextureHelper(gl)
			let texture0 = gl.CubeTexture()

			gl.textureUnits[unit0].targetTexture = texture0

			await thelper.loadFromCubeImageDatas(texture0, [
				'samples/images/cube/Bridge2/posx.jpg',
				'samples/images/cube/Bridge2/negx.jpg',
				'samples/images/cube/Bridge2/posy.jpg',
				'samples/images/cube/Bridge2/negy.jpg',
				'samples/images/cube/Bridge2/posz.jpg',
				'samples/images/cube/Bridge2/negz.jpg',
			])

			let distance = 5.0
			let distance2 = 1.0
			let th = 0
			let th2 = 0
			uniDistance.upload(distance2)
			function animate() {
				requestAnimationFrame(animate)
				gl.resetContext(context)

				// 绘制图元
				// mvpMatrix.rotateBy(1, [1, 1, 0])
				// distance += 0.1
				distance2 += 0.1
				th += 0.01
				th2 += Math.sin((th * th / 2 + th * 2) / th) * 0.02
				uniTh.upload(th)
				uniTh2.upload(th2)
				uniDistance.upload(distance2)
				// mvpMatrix.lookAt([0.0, 2.0, distance], [0, 0, 0], [0, 1, 0])
				// uniMVPMatrix.upload(mvpMatrix)
				glcc.drawElements(glcc.TRIANGLES, indexdata.length, glcc.UNSIGNED_SHORT, 0);
			}
			animate()
		}

		onload = draw
	}
}
