namespace test_webglsample {
	export function testBlinphonLightSample() {
		const format4 = new ogl.VertexFormat(4)
		const format3 = new ogl.VertexFormat(3)
		const format2 = new ogl.VertexFormat(2)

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
			gl.resetContext(context)

			const shaderHelper = new renderlib.ShaderHelper(gl)
			const { program, fshader, vshader } = shaderHelper.createBlinnPhonLight()
			program.use()

			// 获取声明
			let vdeclare = program.getDeclare(vshader)

			let fdeclare = program.getDeclare(fshader)

			const meshHelper = new renderlib.ShapeHelper(gl)
			const plane = meshHelper.createPlane()
			// plane.updateBuffers()
			// plane.uploadToAttrs(vdeclare)

			let eyePos = [0.0, 2.0, 5.0]
			let lightPos = [2, 0, 1]
			let normal = [0, 0, 1]
			vdeclare.uCameraPos.upload(eyePos)
			vdeclare.uLightPos.upload(lightPos)
			vdeclare.uNormal.upload(normal)

			let uniMVPMatrix = vdeclare.uMvpMatrix
			// 定义变换矩阵
			let mvpMatrix = new ogl.MVPMatrix()
			mvpMatrix.lookAt(eyePos as any, [0, 0, 0], [0, 1, 0])
			mvpMatrix.perspective(45, c.width / c.height, 0.1, 100)
			uniMVPMatrix.upload(mvpMatrix)

			let mMatrix = new ogl.MVPMatrix()
			mMatrix.mMatrix = mvpMatrix.mMatrix
			vdeclare.uLightMvpMatrix.upload(mMatrix)

			const thelper = new ogl.TextureHelper(gl)
			let texture0 = gl.Texture()

			let uniTexture0 = fdeclare.uTexture0
			uniTexture0.unit = gl.textureUnits[unit0]
			uniTexture0.unit.targetTexture2D = texture0

			await thelper.loadFromImg(texture0, 'samples/images/texture1.png')

			let curTime = 0
			function animate(time) {
				let dt = (time - curTime) / 1000
				curTime = time
				requestAnimationFrame(animate)
				gl.resetContext(context)

				// 绘制图元
				mvpMatrix.rotateBy(dt * 100, [1, 1, 0])
				uniMVPMatrix.upload(mvpMatrix)
				mMatrix.mMatrix = mvpMatrix.mMatrix
				vdeclare.uLightMvpMatrix.upload(mMatrix)
				// plane.drawShape()
			}
			animate(0)
		}

		onload = draw
	}
}
