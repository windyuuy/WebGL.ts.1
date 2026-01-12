namespace test_webglsample {
    export function testInstancingSample() {
        let vSource = `
// #$predeclare
void main(void){
	vColor        = color;
	vTextureCoord = textureCoord;
	gl_Position   = mvpMatrix * vec4(vec3(offset,0.0)+position, 1.0);
}
`

        let sSource = `
// #$predeclare
void main(void){
	vec4 smpColor0 = texture(texture0, vTextureCoord);
	fragColor   = vec4(vColor.rgb,light[3][1]) * smpColor0;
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
            c.width = 1280
            c.height = 720
            let glcc = ogl.getGLContext(c)

            // 初始化画板
            let gl = new ogl.GLConcept(glcc)
            let context = gl.RenderContext({
                color: ogl.cc4b(0.0, 0.0, 0.0, 1.0),
                depth: 1.0
            })
            gl.resetContext(context)

            window.onbeforeunload = () => {
                context.release()
            }

            // 初始化渲染程序
            class VDeclare extends ogl.SourceDeclear {
                offset = gl.Vertex(vin, vec2)
                position = gl.Vertex(vin, vec3)
                color = gl.Vertex(vin, vec4)
                textureCoord = gl.Vertex(vin, vec2)

                mvpMatrix = gl.VMatrix(uniform, mat4)

                protected vColor = gl.VInner(vout, vec4)
                protected vTextureCoord = gl.VInner(vout, vec2)
            }
            class SDeclare extends ogl.SourceDeclear {
                precisions = {
                    float: highp,
                }
                'light[4]' = gl.VValue(uniform, vec2)
                texture0 = gl.Sampler(uniform, sampler2D)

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
            let attrOffset = vdeclare.offset
            let attrColor = vdeclare.color
            let attrTextureCoord = vdeclare.textureCoord
            let uniMVPMatrix = vdeclare.mvpMatrix

            let fdeclare = program.getDeclare(fshader)
            let uniTexture0 = fdeclare.texture0
            uniTexture0.unit = gl.textureUnits[0]
            let light = fdeclare["light[4]"]
            light.upload([0.1, 0.5, 0.5, 0.1, 0.2, 0.4, 0.5, 1.0])

            let instsCount = 5000.0
            // 定义初始数据
            let translations: number[] = [];
            let offset = 0.1;
            for (let y = -instsCount; y < instsCount; y += 2) {
                for (let x = -instsCount; x < instsCount; x += 2) {
                    let translation: number[] = [];
                    translation[0] = x / instsCount + offset;
                    translation[1] = y / instsCount + offset;
                    translations.push(translation[0])
                    translations.push(translation[1])
                    // translations.push(0)
                }
            }

            let nn = 1 / instsCount / 2
            let vertexPosition = [
                -nn, nn, 0.0,
                nn, nn, 0.0,
                -nn, -nn, 0.0,
                nn, -nn, 0.0,
            ]
            const vertexColor = [
                1.0, 1.0, 1.0, 1.0,
                1.0, 1.0, 1.0, 1.0,
                1.0, 1.0, 1.0, 1.0,
                1.0, 1.0, 1.0, 1.0,
            ];
            const textureCoord = [
                0.0, 0.0,
                1.0, 0.0,
                0.0, 1.0,
                1.0, 1.0,
            ];

            // https://www.cnblogs.com/psklf/p/5750783.html
            // https://www.khronos.org/registry/webgl/specs/latest/2.0/#NO_PRIMITIVE_RESTART_FIXED_INDEX
            const indexdata = [
                0, 1, 2, 3,
                // -1,
                // 3, 2, 1,
                // 3,
            ];

            {
                // 定义缓冲
                let vbuffer = gl.VertexBuffer(translations)
                attrOffset.enable()
                attrOffset.upload(vbuffer, format2)
                attrOffset.setInstancedDivisor(1)
            }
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
                // attrColor.setInstancedDivisor(3)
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

            let texture0 = gl.Texture()

            gl.textureUnits[0].targetTexture2D = texture0

            const thelper = new ogl.TextureHelper(gl)
            thelper.loadFromImg(texture0, 'samples/images/texture0.png', () => {

                let lastTime = Date.now()
                function animate() {
                    let curTime = Date.now()
                    // console.log('fps:', 1000 / (curTime - lastTime))
                    lastTime = curTime
                    requestAnimationFrame(animate)
                    gl.resetContext(context)

                    // 绘制图元
                    mvpMatrix.rotateBy(1, [1, 1, 0])
                    uniMVPMatrix.upload(mvpMatrix)
                    // glcc.drawElements(glcc.TRIANGLES, indexdata.length, glcc.UNSIGNED_SHORT, 0);
                    glcc.drawElementsInstanced(glcc.TRIANGLE_STRIP, indexdata.length, glcc.UNSIGNED_SHORT, 0, instsCount ** 2)
                }
                animate()
            })

        }

        onload = draw
    }
}
