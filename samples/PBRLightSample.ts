namespace test_webglsample {
	export function testPBRLightSample() {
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
	vNormal=vec3(mMatrix)*normal;
	vWorldPos=vec3(mMatrix*vec4(position,1.0));
	gl_Position   = mvpMatrix * vec4(position, 1.0);
}
`

		// 颜色合成规则
		let sSource = `
// #$predeclare
void main(void){
	vec4 sampledColor0 = texture(texture0, vTextureCoord);

	vec3 N=normalize(vNormal);
	vec3 V=normalize(cameraPos-vWorldPos);
	vec3 F0 = vec3(0.04);

	vec3 L=normalize(lightPos-vWorldPos);
	float distance = length(lightPos - vWorldPos);
	float attenuation = 1.0 / (distance * distance);
	// 入射辐射率
	vec3 radiance = lightColor * attenuation;

	// 反射率
	vec3 fr=cookTorranceBDRF(N,V,L,albedo*sampledColor0.rgb,roughness,F0,metallic);

	// 斜射到面上，照射面相对正射面变大，辐射率降低
	float NdotL = max(dot(N, L), 0.0);

	vec3 Lo = fr * radiance * NdotL;
	
	vec3 color=Lo;
	color = pow(color, vec3(1.0/2.2));
	fragColor = vec4(color, sampledColor0.a);

	// fragColor   = sampledColor0 ;
	// fragColor.xyz*=spec;
	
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
			gl.resetContext(context)

			// 初始化渲染程序
			class VDeclare extends ogl.SourceDeclear {
				position = gl.Vertex(vin, vec3)
				textureCoord = gl.Vertex(vin, vec2)

				mvpMatrix = gl.VMatrix(uniform, mat4)
				mMatrix = gl.VMatrix(uniform, mat4)

				normal = gl.VValue(uniform, vec3)

				protected vWorldPos = gl.VInner(vout, vec3)
				protected vTextureCoord = gl.VInner(vout, vec2)
				protected vNormal = gl.VInner(vout, vec3)
			}
			class SDeclare extends ogl.SourceDeclear {
				precisions = {
					float: highp,
				}
				texture0 = gl.Sampler(uniform, sampler2D)

				lightPos = gl.VValue(uniform, vec3)
				cameraPos = gl.VValue(uniform, vec3)
				albedo = gl.VValue(uniform, vec3)
				lightColor = gl.VValue(uniform, vec3)
				roughness = gl.VValue(uniform, vfloat)
				metallic = gl.VValue(uniform, vfloat)

				protected vWorldPos = gl.VInner(vin, vec3)
				protected vTextureCoord = gl.VInner(vin, vec2)
				protected vNormal = gl.VInner(vin, vec3)

				protected fragColor = gl.VInner(vout, vec4)
			}

			let vshader = gl.VertexShader(vSource, gl.def(VDeclare))
			let fshader = gl.FragmentShader(sSource, gl.def(SDeclare))
			fshader.attachLibFunc(ogl.basicConst.PI)
			fshader.attachLibFunc(ogl.pbrFuncs.DistributionGGX)
			fshader.attachLibFunc(ogl.pbrFuncs.GeometrySchlickGGX)
			fshader.attachLibFunc(ogl.pbrFuncs.GeometrySmith)
			fshader.attachLibFunc(ogl.pbrFuncs.fresnelSchlick)
			fshader.attachLibFunc(ogl.pbrFuncs.cookTorranceBDRF)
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
			let eyePos = [0.0, 2.0, 5.0]
			let lightPos = [2, 0, 1]
			let normal = [0, 0, 1]

			vdeclare.normal.upload(normal)
			fdeclare.cameraPos.upload(eyePos)
			fdeclare.lightPos.upload(lightPos)
			fdeclare.lightColor.upload([10.0, 100.0, 10.0])
			fdeclare.metallic.upload(0.5)
			fdeclare.roughness.upload(0.2)
			fdeclare.albedo.upload([1.0, 0.5, 0.5])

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
			mvpMatrix.lookAt(eyePos as any, [0, 0, 0], [0, 1, 0])
			mvpMatrix.perspective(45, c.width / c.height, 0.1, 100)
			uniMVPMatrix.upload(mvpMatrix)

			let mMatrix = new ogl.MVPMatrix()
			mMatrix.mMatrix = mvpMatrix.mMatrix
			vdeclare.mMatrix.upload(mMatrix)

			const thelper = new ogl.TextureHelper(gl)
			let texture0 = gl.Texture()

			gl.textureUnits[unit0].targetTexture2D = texture0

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
				vdeclare.mMatrix.upload(mMatrix)
				glcc.drawElements(glcc.TRIANGLES, indexdata.length, glcc.UNSIGNED_SHORT, 0);
			}
			animate(0)
		}

		onload = draw
	}
}
