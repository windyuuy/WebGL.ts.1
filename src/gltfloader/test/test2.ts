namespace test_webglsample {
	export function testGltfLoader2() {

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

		const format4 = new ogl.VertexFormat(4)
		const format3 = new ogl.VertexFormat(3)
		const format2 = new ogl.VertexFormat(2)

		let draw = async () => {
			let c: HTMLCanvasElement = <HTMLCanvasElement>document.getElementById('canvas')
			c.width = 300
			c.height = 300
			let glcc = ogl.getGLContext(c)

			// 初始化画板
			let gl = new ogl.GLConcept(glcc)
			let context = gl.RenderContext({
				color: ogl.cc4b(0.0, 0.0, 0.0, 1.0),
				depth: 1.0
			})
			gl.resetContext(context)
			glcc.enable(glcc.DEPTH_TEST)

			const predefs = {
				// 若此处 USE_TEXTURE=0，那么会因为 texture0 未被使用，导致编译优化，去除texture0，导致 texture0 获取到id为-1，进一步会导致 index out of range 错误等
				USE_TEXTURE: 1,
			}
			// 初始化渲染程序
			class VDeclare extends ogl.SourceDeclear {
				predefs = predefs
				position = gl.Vertex(vin, vec3)
				color = gl.VValue(uniform, vec4)
				textureCoord = gl.Vertex(vin, vec2)

				mvpMatrix = gl.VMatrix(uniform, mat4)

				protected vColor = gl.VInner(vout, vec4)
				protected vTextureCoord = gl.VInner(vout, vec2)
			}
			class SDeclare extends ogl.SourceDeclear {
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

			let vshader = gl.VertexShader(vSource, gl.def(VDeclare))
			let fshader = gl.FragmentShader(sSource, gl.def(SDeclare))
			fshader.attachLibFunc(ogl.blendfuncs.multiply)
			let program = gl.SourceProgram([vshader, fshader])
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
			// let vertexPosition = new Float32Array([
			// 	-1, 1, 0.0,
			// 	1, 1, 0.0,
			// 	-1, -1, 0.0,
			// 	1, -1, 0.0,
			// ])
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
			// const indexdata = new Int16Array([
			// 	0, 1, 2,
			// 	3, 2, 1,
			// ])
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

			// // 绘制图元
			// glcc.drawElements(glcc.TRIANGLES, indexdata.length, glcc.UNSIGNED_SHORT, 0);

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

			// let texture1 = gl.Texture()
			// gl.textureUnits[1].targetTexture2D = texture1

			// texture1.magfilter = "LINEAR"
			// texture1.minfilter = "LINEAR"
			// texture1.wrapS = "CLAMP_TO_EDGE"
			// texture1.wrapT = "CLAMP_TO_EDGE"

			// const thelper = new ogl.TextureHelper(gl)
			// await thelper.loadFromImg(texture0, 'samples/images/texture0.png')
			// await thelper.loadFromImg(texture1, 'samples/images/texture1.png')
			// thelper.loadFromVideo(texture1, 'samples/videos/hello11.mp4')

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
