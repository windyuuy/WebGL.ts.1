

namespace renderlib {
	export type AssetId = number

	export interface IAsset extends gltfloader.IResObj {
		index: AssetId
	}

	export class AssetsManager extends gltfloader.RawResPool {
		protected _resPool: { [key: number]: IAsset[] }

		init() {
			this._resPool = {}
			return this
		}

		addAsset<T extends IAsset>(obj: T) {
			let name = obj.constructor.name
			let pool = this._resPool[name]
			if (pool == null) {
				pool = []
				this._resPool[name] = pool
			}
			pool[obj.index] = obj
		}

		getAsset<T extends IAsset>(cls: new () => T, id: AssetId): T | undefined {
			let pool = this._resPool[name]
			let obj = pool[id]
			return obj as T
		}

		getAssets<T extends IAsset>(cls: new () => T): T[] {
			let pool = this._resPool[name]
			return pool as T[]
		}
	}
}
