
namespace renderlib {
	export class PARAMSSYMBOLS {
		/**
		 * 指代前一个参数
		 */
		public static readonly Previous = Symbol("PREVIOUS");
		public static getPrevious<T>(_a: T | symbol, d: T): T {
			let a: T
			if (typeof (_a) == "symbol") {
				if (_a == PARAMSSYMBOLS.Previous) {
					a = d
				} else {
					throw new Error("invalid params a")
				}
			} else {
				a = _a
			}
			return a;
		}
	}

	export type IterableNumbers = IterableIterator<number | IterableNumbers> | Array<number | IterableNumbers>

	type IterFunc = (a: IterableNumbers, iterQueue: number[], ii: number) => void

	function genNumForeachIter<T extends IterableNumbers>(_a: IterableNumbers | symbol, vp: (e: number) => number): IterFunc {
		let iter = (a: IterableNumbers, iterQueue: number[], ii: number) => {
			for (let e of a) {
				if (typeof (e) == "number") {
					vp(e)
				} else {
					iterQueue[ii + 1] = 0
					iter(e, iterQueue, ii + 1)
				}
				iterQueue[ii]++
			}
		}
		return iter
	}

	function startIter(iter: IterFunc, a: IterableNumbers) {
		return iter(a, [0], 0)
	}

	function genNumAssignIter<T extends IterableNumbers>(out: T, _a: IterableNumbers | symbol, vp: (e: number) => number): IterFunc {
		let iter = (a: IterableNumbers, iterQueue: number[], ii: number) => {
			for (let e of a) {
				if (typeof (e) == "number") {
					let co: IterableNumbers = out
					for (let ij = 0; ij < ii; ij++) {
						let j = iterQueue[ij]
						co = co[j] as IterableNumbers
					}
					co[iterQueue[ii]] = vp(e)
				} else {
					iterQueue[ii + 1] = 0
					iter(e, iterQueue, ii + 1)
				}
				iterQueue[ii]++
			}
		}
		return iter
	}

	class MatToolClz {
		/**
		 * 元素数乘
		 */
		public multiplyScalar<T extends IterableNumbers>(out: T, a: IterableNumbers | symbol, b: number): T {
			a = PARAMSSYMBOLS.getPrevious(a, out)
			let iter = genNumAssignIter(out, a, (e) => e * b)
			startIter(iter, a)
			return out
		}

		public toTile(a: IterableNumbers): number[] {
			let tiles: number[] = []
			let iter = genNumForeachIter(a, (e) => tiles.push(e))
			startIter(iter, a)
			return tiles
		}
	}

	export const MatTool = new MatToolClz()
}
