namespace ogl {
	export class PublicSync {
		protected _gl: WebGLRC
		constructor(gl: WebGLRC) {
			this._gl = gl
		}

		wait() {
			this._gl.finish()
		}

		flush() {
			this._gl.flush()
		}
	}

	export class SyncFence {
		protected _gl: WebGLRC
		protected _sync: WebGLSync
		/**
		 * - condition Must be gl.SYNC_GPU_COMMANDS_COMPLETE.
		 * - flags Must be 0,(exists for extensions only).
		 */
		constructor(gl: WebGLRC, condition: GLenum = gl.SYNC_GPU_COMMANDS_COMPLETE, flags: GLbitfield = 0) {
			this._gl = gl
			this._sync = gl.fenceSync(condition, flags)
		}

		release() {
			const gl = this._gl
			gl.deleteSync(this._sync)
			delete (this as any)._sync
		}

		isValid() {
			return this._gl.isSync(this._sync)
		}

		/**
		 * Blocks and waits for a WebGLSync object to become signaled or a given timeout to be passed.
		 * 等待命令执行完毕
		 */
		wait(timeout: GLint64, flags: GLbitfield): GLenum {
			return this._gl.clientWaitSync(this._sync, flags, timeout)
		}
		/**
		 * - Returns immediately, but waits on the GL server until the given WebGLSync object is signaled.
		 * - https://blog.csdn.net/yutianzuijin/article/details/8507355
		 * - http://citeseerx.ist.psu.edu/viewdoc/download?doi=10.1.1.192.9491&rep=rep1&type=pdf
		 * - server中的命令执行并不全是完全阻塞同步的，特别是io操作
		 */
		waitInside(timeout: GLint64, flags: GLbitfield = 0): void {
			return this._gl.waitSync(this._sync, flags, timeout)
		}

		/**
		 * always return gl.SYNC_FENCE
		 */
		get objectType(): GLenum {
			const gl = this._gl
			return gl.getSyncParameter(this._sync, gl.OBJECT_TYPE)
		}

		get status(): GLenum {
			const gl = this._gl
			return gl.getSyncParameter(this._sync, gl.SYNC_STATUS)
		}

		get condition(): GLenum {
			const gl = this._gl
			return gl.getSyncParameter(this._sync, gl.SYNC_CONDITION)
		}

		get flags(): GLenum {
			const gl = this._gl
			return gl.getSyncParameter(this._sync, gl.SYNC_FLAGS)
		}
	}
}
