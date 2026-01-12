namespace test_webglsample {
	export class DrawProcedureContext extends Object {
		initContext() {
		}
		prepareDatas() {
		}
		loadTextures() {
		}
		prepareMesh() {

		}
	}

	// declare shader sources
	export interface IDrawProcedure {
		switchContext()
		prepareDatas()
		createFrameBuffer()
		createProgram()
		createDataBuffers()
		uploadInputs()
		drawShape()
		switchProcedure()
		initProcedure()
	}

	export class DrawProcedure implements IDrawProcedure {
		initProcedure() {
			this.createProgram()
			this.createDataBuffers()
			this.createFrameBuffer()
		}
		switchContext() {
		}
		prepareDatas() {
		}
		loadTextures() {
		}
		createFrameBuffer() {
		}
		createProgram() {
		}
		createDataBuffers() {
		}
		uploadInputs() {
		}
		drawShape() {
		}
		switchProcedure() {

		}

	}
}
