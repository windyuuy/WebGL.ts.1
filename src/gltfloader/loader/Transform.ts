namespace gltfloader {
	export class NodeTransform {
		protected _needUpdate: boolean = false
		matrix: Matrix4
		rotation: Quaternion
		scale: Vector3
		translation: Vector3

		// 默认值
		static iVec3 = Vector3.create()
		static iQuat = Quaternion.create()

		static rtype = 'NodeTransform'
		static async from(nodeInfo: Node) {
			let transform = new NodeTransform()
			let matrix: Matrix4
			let m = nodeInfo.matrix
			if (m) {
				matrix = Matrix4.fromValues(m[0], m[1], m[2], m[3], m[4], m[5], m[6], m[7], m[8], m[9], m[10], m[11], m[12], m[13], m[14], m[15])
			} else {
				matrix = Matrix4.create()
			}

			let rot = nodeInfo.rotation
			let tr = nodeInfo.rotation
			let sc = nodeInfo.scale
			let scale = sc ? Vector3.fromValues(sc[0], sc[1], sc[2]) : Vector3.create()
			let translation = tr ? Vector3.fromValues(tr[0], tr[1], tr[2]) : Vector3.create()
			let rotation = rot ? Quaternion.fromValues(rot[0], rot[1], rot[2], rot[3]) : Quaternion.create()

			transform.matrix = matrix
			transform.scale = scale
			transform.translation = translation
			transform.rotation = rotation

			if (rot || tr || sc) {
				transform._needUpdate = true
			}

			return transform
		}

		update() {
			if (this._needUpdate) {
				let matrixTrans = Matrix4.fromRotationTranslationScale(Matrix4.create(), this.rotation, this.translation, this.scale)
				Matrix4.mul(this.matrix, this.matrix, matrixTrans)
				this.rotation = Float32Array.from(NodeTransform.iQuat);
				this.scale = Float32Array.from(NodeTransform.iVec3);
				this.translation = Float32Array.from(NodeTransform.iVec3);
				// this.rotation.set(NodeTransform.iQuat)
				// this.scale.set(NodeTransform.iVec3)
				// this.translation.set(NodeTransform.iVec3)
			}
		}
	}

}
