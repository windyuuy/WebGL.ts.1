namespace gltfloader {
	export interface IResObj {
		index: number
	}

	export class RawResPool {
		protected _resPool: { [key: string]: { [key: number]: any } }
	}

	export class ResPool extends RawResPool {
		protected _resPool: { [key: string]: { [key: number]: any } } = {}
		getItemPool(key: string) {
			let pool = this._resPool[key]
			return pool ? pool : this._resPool[key] = {}
		}
		getItem(key: string, id: number) {
			let pool = this._resPool[key]
			return pool ? pool[id] : undefined
		}
		addItem(key: string, id: number, res: any) {
			let pool = this._resPool[key]
			if (!pool) {
				pool = {}
				this._resPool[key] = pool
			}
			pool[id] = res
		}
	}

	export class ResMG {
		resPool = new ResPool()
	}
}
