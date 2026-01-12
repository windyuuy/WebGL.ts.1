namespace gltfloader {
	export class GameWrap {
		defaultSceneIndex: Interger = 0
		scenes: SceneWrap[]
		/**
		 * 包含所有节点对象等，通过资源类型和id即可从中获取所需资源对象
		 */
		resMG: ResMG
		static rtype = 'GameWrap'
		get defaultScene() {
			return this.scenes[this.defaultSceneIndex]
		}
	}

}
