
namespace renderlib {
	/**
	 * Node 作为组合关系
	 */
	export class ImageNode implements IAsset {
		index: number
		camera: number
		// mesh: MeshSpec
		// 绝对坐标系下空间线性转换
		transform: TransformData
		mesh: number
	}
}
