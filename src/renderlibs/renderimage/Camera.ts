
namespace renderlib {
	export class CameraData {
		/**
		 * vp 矩阵
		 * - Float32Array 型或者是 GLfloat 序列值.假定值以列主要顺序提供
		 * - 必须是非转置矩阵
		 */
		matrix: Float32Array
		index: number
		/**
		 * 寄宿的节点
		 */
		node: number
		mode: "perspective" | "orthographic"
	}

	export class PerspectiveCamera {
		/**
		 * 方位
		 */
		transform: TransformData
		/**
		 * 夹角
		 */
		fieldOfView: number
		clipping: {
			/**
			 * 远裁面
			 */
			near: number
			/**
			 * 近裁面
			 */
			far: number
		}
	}
}
