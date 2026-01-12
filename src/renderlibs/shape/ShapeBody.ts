
namespace renderlib {

	export type DemenssionFiller = (anchor: number[]) => number

	export class SeperateShapeBody<T extends number[] = number[]> {
		public vertexes: T[] = []

		/**
		 * 复制
		 */
		clone() {
			let s = new SeperateShapeBody<T>()
			s.vertexes = this.vertexes.concat()
			return s;
		}

		/**
		 * 改变维度
		 * @param di 改为 di 维
		 * @param filler 如果需要提升维度，那么使用 filler 提供填充值
		 */
		changeDimension(di: number, filler: DemenssionFiller | number = 0) {
			let e0 = this.vertexes[0]
			if (e0 == null) {
				return this
			}
			let di0 = e0.length;
			let dv: Function
			if (typeof (filler) == "function") {
				dv = filler
			} else {
				dv = () => filler
			}
			if (di0 < di) {
				for (let i = 0; i < this.vertexes.length; i++) {
					let e = this.vertexes[i]
					for (let j = di0; j < di; j++) {
						e.push(dv([i, j]))
					}
				}
			} else if (di0 > di) {
				for (let e of this.vertexes) {
					for (let j = di0; j < di; j++) {
						e.splice(di0)
					}
				}
			} else {
				// nothing todo
			}
			return this
		}

		/**
		 * 展开
		 */
		public toTile(): number[] {
			return MatTool.toTile(this.vertexes)
		}

	}
}
