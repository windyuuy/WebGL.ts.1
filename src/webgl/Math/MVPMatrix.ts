namespace ogl {
	export interface MMatrix {
		matrix: Float32Array
		update(): void
	}

	let matTool: MatIV = new MatIV()
	export let createIM = () => {
		return matTool.identity(matTool.create());
	}

	export class MVPMatrix implements MMatrix {
		protected _mMatrix: any
		protected _vMatrix: any
		protected _pMatrix: any
		protected _vpMatrix: any
		protected _mvpMatrix: any

		protected _isVPDirty: boolean = false
		protected _isMDirty: boolean = false

		constructor() {
			this._mMatrix = createIM()
			this._vMatrix = createIM()
			this._pMatrix = createIM()
			this._vpMatrix = createIM()
			this._mvpMatrix = createIM()
		}

		get matrix(): Float32Array {
			return this._mvpMatrix
		}

		protected markMDirty() {
			this._isMDirty = true
		}

		protected markVPDirty() {
			this._isVPDirty = true
		}

		get dirty(): boolean {
			return this._isMDirty || this._isVPDirty
		}

		lookAt(eye: Vec3, center: Vec3, up: Vec3) {
			matTool.lookAt(eye, center, up, this._vMatrix);
			this.markVPDirty()
		}

		perspective(
			/**
			* 张角
			*/
			fovy: number,
			/**
			 * 长宽比
			 */
			aspect: number,
			/**
			 * 远
			 */
			near: number,
			/**
			 * 近
			 */
			far: number) {
			matTool.perspective(fovy, aspect, near, far, this._pMatrix);
			this.markVPDirty()
		}

		ortho(left: number, right: number, top: number, bottom: number, near: number, far: number) {
			matTool.ortho(left, right, top, bottom, near, far, this._pMatrix);
			this.markVPDirty()
		}

		moveBy(v3: Vec3) {
			matTool.translate(this._mMatrix, v3, this._mMatrix);
			this.markMDirty()
		}

		moveTo(v3: Vec3) {
			this.resetPosition()
			this.moveBy(v3)
		}

		resetPosition() {
			let m = this._mMatrix
			m[12] = 0; m[13] = 0; m[14] = 0;
			this.markMDirty()
		}

		rotateBy(rotation: number, v3: Vec3 = [0, 0, 1]) {
			let rad = (rotation % 360) * Math.PI / 180;
			matTool.rotate(this._mMatrix, rad, v3, this._mMatrix);
			this.markMDirty()
		}

		scaleBy(v3: Vec3) {
			matTool.scale(this._mMatrix, v3, this._mMatrix)
			this.markMDirty()
		}

		update() {
			if (!this.dirty) {
				return
			}

			if (this._isVPDirty) {
				matTool.multiply(this._pMatrix, this._vMatrix, this._vpMatrix);
			}
			if (this._isMDirty || this._isVPDirty) {
				matTool.multiply(this._vpMatrix, this._mMatrix, this._mvpMatrix);
			}
		}

		set mMatrix(value: Float32Array) {
			this._mMatrix = value
			this.markMDirty()
		}
		get mMatrix(): Float32Array {
			return this._mMatrix
		}
		set vMatrix(value: Float32Array) {
			this._vMatrix = value
			this.markVPDirty()
		}
		get vMatrix(): Float32Array {
			return this._vMatrix
		}
		set pMatrix(value: Float32Array) {
			this._pMatrix = value
			this.markVPDirty()
		}
		get pMatrix(): Float32Array {
			return this._pMatrix
		}
	}
}
