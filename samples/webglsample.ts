namespace test_webglsample {
	export function testwebglsample() {

		let vSource = `

attribute vec3 position;
attribute vec4 color;
uniform mat4 mvpMatrix;
varying vec4 vColor;

void main(void) {
    vColor = color;
    gl_Position = mvpMatrix * vec4(position,1.0);
}
`

		let sSource = `
precision mediump float;
varying vec4 vColor;
void main(void){
    gl_FragColor = vec4(1.0, 1.0, 1.0, 1.0);
}
`

		let getGLContext = (canvas: HTMLCanvasElement): WebGLRenderingContext => {
			let gl = canvas.getContext('webgl') || (canvas.getContext('experimental-webgl') as (WebGLRenderingContext | null));
			return gl!
		}

		let initContext = (gl: WebGLRenderingContext) => {
			// 重置当前颜色（为黑色）
			// 颜色值为（0~1）
			gl.clearColor(0.0, 0.0, 0.0, 1.0)
			gl.clearDepth(1.0)
			// 使用当前颜色，清除画面
			gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
		}

		let createShader = (gl: WebGLRenderingContext, params: { stype: number, source: string }): WebGLShader | null => {
			let shader = gl.createShader(params.stype)!
			gl.shaderSource(shader, params.source)
			gl.compileShader(shader)
			if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
				return shader
			} else {
				alert(gl.getShaderInfoLog(shader))
			}
			return null
		}

		let createProgram = (gl: WebGLRenderingContext, sources: { vs: string, ss: string }): WebGLProgram | null => {
			let vshader = createShader(gl, { stype: gl.VERTEX_SHADER, source: sources.vs })!
			let sshader = createShader(gl, { stype: gl.FRAGMENT_SHADER, source: sources.ss })!

			let program = gl.createProgram()!
			gl.attachShader(program, vshader)
			gl.attachShader(program, sshader)
			gl.linkProgram(program)

			if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
				return program
			} else {
				alert(gl.getShaderInfoLog(program))
			}
			return null
		}

		let createVBO = (gl: WebGLRenderingContext, data): WebGLBuffer => {
			let vbo = gl.createBuffer()!
			gl.bindBuffer(gl.ARRAY_BUFFER, vbo)
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW)
			gl.bindBuffer(gl.ARRAY_BUFFER, null)
			return vbo
		}

		let createMVPMatrix = (params: { width: number, height: number }) => {
			// 使用MinMatrix.js对矩阵的相关处理  
			// matIV对象生成
			let m: ogl.MatIV = new ogl.MatIV();

			// 各种矩阵的生成和初始化
			let mMatrix = m.identity(m.create());
			let vMatrix = m.identity(m.create());
			let pMatrix = m.identity(m.create());
			let mvpMatrix = m.identity(m.create());

			// 视图变换坐标矩阵
			m.lookAt([0.0, 1.0, 3.0], [0, 0, 0], [0, 1, 0], vMatrix);

			// 投影坐标变换矩阵
			m.perspective(90, params.width / params.height, 0.1, 100, pMatrix);

			// 各矩阵想成，得到最终的坐标变换矩阵
			m.multiply(pMatrix, vMatrix, mvpMatrix);
			m.multiply(mvpMatrix, mMatrix, mvpMatrix);

			return mvpMatrix
		}

		let draw = () => {
			let c: HTMLCanvasElement = <HTMLCanvasElement>document.getElementById('canvas')
			c.width = 300
			c.height = 300
			let gl = getGLContext(c)
			initContext(gl)

			let program = createProgram(gl, { vs: vSource, ss: sSource })!
			gl.useProgram(program)

			let attrPosition = gl.getAttribLocation(program, 'position')
			let uniMVPMatrix = gl.getUniformLocation(program, 'mvpMatrix')

			let attrStride = 3
			let vertexPosition = [
				0.0, 1.0, 0.0,
				1.0, 0.0, 0.0,
				-1.0, 0.0, 0.0
			]
			let vbo = createVBO(gl, vertexPosition)
			gl.bindBuffer(gl.ARRAY_BUFFER, vbo)
			// 缓冲区对象分配给 attrPosition 变量
			gl.vertexAttribPointer(attrPosition, attrStride, gl.FLOAT, false, 0, 0)
			// 连接 attrPosition 变量和分配给它的缓冲对象
			gl.enableVertexAttribArray(attrPosition)
			gl.bindBuffer(gl.ARRAY_BUFFER, null)

			let mvpMatrix = createMVPMatrix({ width: c.width, height: c.height })
			gl.uniformMatrix4fv(uniMVPMatrix, false, mvpMatrix)

			gl.drawArrays(gl.TRIANGLES, 0, 3)
			gl.flush()
		}

		onload = draw
	}
}