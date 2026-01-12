
namespace renderlib {
	type T = [number, number, number]
	export type Anchor3Type = [T, T]

	export class Point3Pair implements relation.IFiller {
		protected blp: T
		protected size: T

		fill(blp: T, size: T): Point3Pair {
			this.blp = blp
			this.size = size
			return this
		}
	}

	export interface ReadonlyBox {
		genShape(di?: number, filler?: DemenssionFiller | number): SeperateShapeBody<T>
		genTriStripIndexes()
	}

	export class Box extends Point3Pair implements ReadonlyBox {
		public static defaultValue: ReadonlyBox = new Box().initWithAnchor([0, 0, 0], [1, 1, 1]);

		fillWith(value: number) {
			return this.initWithAnchor([value, value, value], [0, 0, 0])
		}

		initWithAnchor(p: T, size: T) {
			this.blp = p;
			this.size = size;
			return this
		}
		/**
		 * 由形状和锚点构建出对应维度下的基本形状
		 * @param di 
		 * @param filler 
		 */
		genShape(di: number = 3, filler: DemenssionFiller | number = 0): SeperateShapeBody<T> {
			let s = new SeperateShapeBody<T>()
			s.vertexes.push([this.blp[0], this.blp[1], this.blp[2]])
			s.vertexes.push([this.blp[0] + this.size[0], this.blp[1], this.blp[2]])
			s.vertexes.push([this.blp[0] + this.size[0], this.blp[1] + this.size[1], this.blp[2]])
			s.vertexes.push([this.blp[0], this.blp[1] + this.size[1], this.blp[2]])
			s.vertexes.push([this.blp[0], this.blp[1] + this.size[1], this.blp[2] + this.size[2]])
			s.vertexes.push([this.blp[0] + this.size[0], this.blp[1] + this.size[1], this.blp[2] + this.size[2]])
			s.vertexes.push([this.blp[0] + this.size[0], this.blp[1], this.blp[2] + this.size[2]])
			s.vertexes.push([this.blp[0], this.blp[1], this.blp[2] + this.size[2]])
			if (di != null) {
				s.changeDimension(di, filler)
			}
			return s
		}

		public genTriStripIndexes() {
			return [1, 0, 2, 3, 5, 4, 7, 3, 7, 0, 7, 1, 6, 2, 6, 5, 7]
		}

		public getTriIndexes() {
			return [1, 0, 2, 2, 0, 3, 2, 3, 4, 2, 4, 5, 3, 7, 4, 3, 0, 7, 7, 0, 1, 7, 1, 6, 6, 1, 2, 6, 2, 5, 4, 7, 6, 4, 6, 5,]
		}
	}
}
