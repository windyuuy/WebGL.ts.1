
namespace renderlib {
	export class LazyTransform {
		matrix: Matrix4
		rotation: Quaternion
		scale: Vector3
		translation: Vector3

		dirty: Boolean

		static iVec3 = Vector3.create()
		static iQuat = Quaternion.create()
		static rtype = 'Transform'

	}

	export class Transform extends LazyTransform {

		markDirty() {
			this.dirty = true
		}

		reset() {
			Matrix4.identity(this.matrix)
			this.rotation = Float32Array.from(Transform.iQuat);
			this.scale = Float32Array.from(Transform.iVec3);
			this.translation = Float32Array.from(Transform.iVec3);
		}

		update() {
			if (this.dirty) {
				this.dirty = false

				let matrixTrans = Matrix4.fromRotationTranslationScale(Matrix4.create(), this.rotation, this.translation, this.scale)
				Matrix4.mul(this.matrix, this.matrix, matrixTrans)
				this.rotation = Float32Array.from(Transform.iQuat);
				this.scale = Float32Array.from(Transform.iVec3);
				this.translation = Float32Array.from(Transform.iVec3);
			}
		}
	}

	/**
	 * 剥离空间变换依赖关系，外部可定制全局、局部变换依赖关系
	 */
	export class TransformRelationManager {

	}
}
