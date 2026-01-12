namespace ogl {
	/**
	 * 指定矩形裁剪区域
	 * - 绘制流程: 启用裁剪测试, 设置裁剪区域 -> 绘制内容 -> 关闭裁剪测试
	 */
	export class RectScissor {
		_gl: WebGLRC

		rect: Rect

		static _currentRect: Rect
		_dirty: boolean = false
		constructor(gl: WebGLRC, rect: RawRect) {
			this._gl = gl
			this.rect = new Rect(rect)
			if (!!rect) {
				this._dirty = true
			}
		}

		get rawrect(): Rect {
			const gl = this._gl
			const rawrect = gl.getParameter(gl.SCISSOR_BOX)
			return new Rect({
				x: rawrect[0],
				y: rawrect[1],
				width: rawrect[2],
				height: rawrect[3],
			})
		}

		use() {
			const gl = this._gl
			gl.enable(gl.SCISSOR_TEST)
		}

		unuse() {
			const gl = this._gl
			gl.disable(gl.SCISSOR_TEST)
		}

		isStrict: boolean = false
		get isDirty(): boolean {
			if (!this.isStrict) {
				return RectScissor._currentRect != this.rect
			} else {
				return !RectScissor._currentRect.equal(this.rect)
			}
		}
		update() {
			if (this.isDirty) {
				const gl = this._gl
				const rect = this.rect
				gl.scissor(rect.x, rect.y, rect.width, rect.height)
			}
		}

	}
}
