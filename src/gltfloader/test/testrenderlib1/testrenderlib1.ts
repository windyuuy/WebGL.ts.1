namespace testrenderlib {
	export function testGltfLoader4() {

		const format4 = new ogl.VertexFormat(4)
		const format3 = new ogl.VertexFormat(3)
		const format2 = new ogl.VertexFormat(2)

		let draw = async () => {
			const renderSettings = new RenderSettings()

			let c: HTMLCanvasElement = <HTMLCanvasElement>document.getElementById('canvas')
			c.width = renderSettings.canvasSettings.width
			c.height = renderSettings.canvasSettings.height
			let glcc = ogl.getGLContext(c)

			// 初始化画板
			let gl = new ogl.GLConcept(glcc)
			let context = gl.RenderContext(renderSettings.renderContextParams)
			gl.resetContext(context)
			glcc.enable(glcc.DEPTH_TEST)

			let { vshader, fshader, program, predefs } = testrenderlib.createRenderProgram(gl)
			program.use()

			// 获取声明
			let vdeclare = program.getDeclare(vshader)
			let attrPosition = vdeclare.position
			let uniColor = vdeclare.color
			let attrTextureCoord = vdeclare.textureCoord
			let uniMVPMatrix = vdeclare.mvpMatrix

			let fdeclare = program.getDeclare(fshader)
			let uniTexture0 = fdeclare.texture0
			uniTexture0.unit = gl.textureUnits[0]
			let uniTexture1 = fdeclare.texture1
			uniTexture1.unit = gl.textureUnits[1]
			let light = fdeclare["light"]
			light.upload([1.0, 0.5])

			let gameWrap: gltfloader.GameWrap
			{
				let loader = new gltfloader.GltfLoader()
				let parser = new gltfloader.GltfParser()
				parser.loader = loader
				{
					// let uri = "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/BoxTextured/glTF-Embedded/BoxTextured.gltf"
					// let uri = "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Duck/glTF-Embedded/Duck.gltf"
					// let uri = "./assets/woods/2CylinderEngine.gltf"
					let uri = "./assets/woods/Duck.gltf"
					// let uri = "./assets/woods/Box.gltf"
					// let uri = "./assets/woods/BoxTextured.gltf"
					gameWrap = await parser.load(uri)
					gameWrap.scenes[0].children[0].children[0].mesh.primitives[0].attributes.position.accessor.toTiledBuffer()
					console.log(gameWrap)
				}
			}

			// 定义初始数据
			let box = gameWrap.defaultScene.children[0].children[0]
			let primitive = box.mesh.primitives[0]
			let vertexPosition = primitive.attributes['position'].toTiledBuffer()
			let textureCoord
			if (predefs.USE_TEXTURE) {
				textureCoord = primitive.attributes['texcoord_0'].toTiledBuffer()
			} else {
				textureCoord = new Float32Array([
					0.0, 0.0,
					1.0, 0.0,
					0.0, 1.0,
					1.0, 1.0,
				])

				let color = primitive.material.pbrMetallicRoughness!.baseColorFactor
				uniColor.upload([1.0, 1.0, 0.0, 1.0])
			}
			let indexdata = primitive.indices.toTiledBuffer()

			{
				// 定义缓冲
				// let vbuffer = gl.VertexBuffer(vertexPosition)
				let vbuffer = gl.VertexBuffer(vertexPosition.byteLength + textureCoord.byteLength)
				// vbuffer.uploadData(vertexPosition, 0)
				// vbuffer.uploadData(vertexColor, vertexPosition.byteLength)
				// vbuffer.uploadData(textureCoord, vertexPosition.byteLength + vertexColor.byteLength)
				vbuffer.uploadDatas([vertexPosition, textureCoord])

				attrPosition.enable()
				attrPosition.upload(vbuffer, format3)

				// attrColor.enable()
				// attrColor.upload(vbuffer, format4.clone({ offset: vertexPosition.byteLength }))

				attrTextureCoord.enable()
				attrTextureCoord.upload(vbuffer, format2.clone({ offset: vertexPosition.byteLength }))
			}
			{
				let ibuffer = gl.ElementBuffer(indexdata)
				ibuffer.use()
			}
			// 定义变换矩阵
			let mvpMatrix = new ogl.MVPMatrix()
			mvpMatrix.lookAt([0.0, 0.0, 500.0], [0, 0, 0], [0, 1, 0])
			mvpMatrix.mMatrix = Float32Array.from(box.transform.matrix)
			mvpMatrix.perspective(45, c.width / c.height, 0.1, 1000)
			uniMVPMatrix.upload(mvpMatrix)

			if (predefs.USE_TEXTURE) {
				let pbrTexture = primitive.material.pbrMetallicRoughness!.baseColorTexture.texture

				let texture0 = gl.Texture()
				gl.textureUnits[0].targetTexture2D = texture0

				texture0.setParam(glcc.TEXTURE_MAG_FILTER, pbrTexture.sampler.magFilter)
				texture0.setParam(glcc.TEXTURE_MIN_FILTER, pbrTexture.sampler.minFilter)
				texture0.setParam(glcc.TEXTURE_WRAP_S, pbrTexture.sampler.wrapS)
				texture0.setParam(glcc.TEXTURE_WRAP_T, pbrTexture.sampler.wrapT)

				const imgsrc0 = pbrTexture.source.image
				texture0.upload(imgsrc0)
				texture0.update()
			}

			function animate() {
				requestAnimationFrame(animate)
				gl.resetContext(context)

				// 绘制图元
				mvpMatrix.moveBy([0, 0, -2])
				// mvpMatrix.rotateBy(1, [1, 1, 0])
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
