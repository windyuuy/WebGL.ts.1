
namespace renderlib {
	export class ATransform {
		_needUpdate: boolean = false
		matrix: Matrix4
		rotation: Quaternion
		scale: Vector3
		translation: Vector3

		static iVec3 = Vector3.create()
		static iQuat = Quaternion.create()
		static rtype = 'Transform'

		reset() {
			Matrix4.identity(this.matrix)
			this.rotation = Float32Array.from(Transform.iQuat);
			this.scale = Float32Array.from(Transform.iVec3);
			this.translation = Float32Array.from(Transform.iVec3);
			// this.rotation.set(Transform.iQuat)
			// this.scale.set(Transform.iVec3)
			// this.translation.set(Transform.iVec3)
		}

		update() {
			if (this._needUpdate) {
				let matrixTrans = Matrix4.fromRotationTranslationScale(Matrix4.create(), this.rotation, this.translation, this.scale)
				Matrix4.mul(this.matrix, this.matrix, matrixTrans)
				this.rotation = Float32Array.from(Transform.iQuat);
				this.scale = Float32Array.from(Transform.iVec3);
				this.translation = Float32Array.from(Transform.iVec3);
				// this.rotation.set(Transform.iQuat)
				// this.scale.set(Transform.iVec3)
				// this.translation.set(Transform.iVec3)
			}
		}

	}

}
