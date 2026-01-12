
namespace renderlib {
	export class TransformData {
		matrix: Matrix4
	}

	export class TransformPureOp extends TransformData {

		reset() {
			Matrix4.identity(this.matrix)
		}

	}
}
