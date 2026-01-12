namespace test_webglsample {
    export function testSample() {
        let vSource = `
// #$predeclare

void main(void) {
    vColor = color;
    gl_Position = mvpMatrix * vec4(position,1.0);
}
`

        let sSource = `
precision mediump float;
// #$predeclare
void main(void){
    gl_FragColor = vColor;
}
`

        let attribute = ogl.attribute
        let uniform = ogl.uniform
        let varying = ogl.varying
        let vec3 = ogl.vec3
        let vec4 = ogl.vec4
        let mat4 = ogl.mat4

        let draw = () => {
            let c: HTMLCanvasElement = <HTMLCanvasElement>document.getElementById('canvas')
            c.width = 300
            c.height = 300
            let glcc = ogl.getGLContext(c)

            let gl = new ogl.GLConcept(glcc)
            let context = gl.RenderContext({
                color: ogl.cc4b(0.0, 0.0, 0.0, 1.0),
                depth: 1.0
            })
            gl.resetContext(context)

            class VDeclare extends ogl.SourceDeclear {
                position = gl.Vertex(attribute, vec3)
                color = gl.Vertex(attribute, vec4)
                mvpMatrix = gl.VMatrix(uniform, mat4)
                vColor = gl.VInner(varying, vec4)
            }
            class SDeclare extends ogl.SourceDeclear {
                vColor = gl.VInner(varying, vec4)
            }

            let vshader = gl.VertexShader(vSource, gl.def(VDeclare))
            let fshader = gl.FragmentShader(sSource, gl.def(SDeclare))
            let program = gl.SourceProgram([vshader, fshader])
            program.use()

            let attrPosition = program.getDeclare(vshader).position
            let attrColor = program.getDeclare(vshader).color
            let uniMVPMatrix = program.getDeclare(vshader).mvpMatrix

            let vertexPosition = [
                0.0, 1.0, 0.0,
                1.0, 0.0, 0.0,
                -1.0, 0.0, 0.0,
                0.0, -1.0, 0.0,
            ]
            let format3 = new ogl.VertexFormat(3)
            let vbuffer = gl.VertexBuffer(vertexPosition)
            attrPosition.enable()
            attrPosition.upload(vbuffer, format3)

            let vertexColor = [
                1.0, 0.0, 0.0, 1.0,
                0.0, 1.0, 0.0, 1.0,
                0.0, 0.0, 1.0, 1.0,
                1.0, 1.0, 1.0, 1.0,
            ]
            let format4 = new ogl.VertexFormat(4)
            let vbufferColor = gl.VertexBuffer(vertexColor)
            attrColor.enable()
            attrColor.upload(vbufferColor, format4)

            let indexdata = [
                0, 1, 2,
                3, 0, 2,
            ]
            let ibuffer = gl.ElementBuffer(indexdata)
            ibuffer.use()

            let mvpMatrix = new ogl.MVPMatrix()
            mvpMatrix.lookAt([0.0, 1.0, 3.0], [0, 0, 0], [0, 1, 0])
            mvpMatrix.perspective(90, c.width / c.height, 0.1, 100)
            uniMVPMatrix.upload(mvpMatrix)

            // glcc.drawArrays(glcc.TRIANGLES,0,3)
            glcc.drawElements(glcc.TRIANGLES, indexdata.length, glcc.UNSIGNED_SHORT, 0);

            // mvpMatrix.moveBy([1.5, 0.0, 0.0])
            // uniMVPMatrix.upload(mvpMatrix)
            // glcc.drawArrays(glcc.TRIANGLES,0,3)

            // mvpMatrix.moveTo([0.0, -1.0, 0.0])
            // uniMVPMatrix.upload(mvpMatrix)
            // glcc.drawArrays(glcc.TRIANGLES,0,3)

            mvpMatrix.moveBy([1.5, 0.0, 0.0])
            mvpMatrix.rotateBy(20)
            uniMVPMatrix.upload(mvpMatrix)
            glcc.drawArrays(glcc.TRIANGLES, 0, 3)

            mvpMatrix.moveBy([0.0, -1.5, 0.0])
            mvpMatrix.rotateBy(20)
            uniMVPMatrix.upload(mvpMatrix)
            glcc.drawArrays(glcc.TRIANGLES, 0, 3)

            // mvpMatrix.moveBy([-3,0,0])
            // mvpMatrix.scaleBy([2,1,1,])
            // uniMVPMatrix.upload(mvpMatrix)
            // glcc.drawArrays(glcc.TRIANGLE_FAN,0,3)

            glcc.flush()
        }

        onload = draw
    }
}
