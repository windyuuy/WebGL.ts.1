
namespace renderlib {
	type T = [number, number]
	export type AnchorType = [T, T]

	export class PointPair implements relation.IFiller {
		protected blp: T
		protected size: T

		fill(blp: T, size: T): PointPair {
			this.blp = blp
			this.size = size
			return this
		}
	}

	export interface ReadonlyRectangle {
		genShape(di?: number, filler?: DemenssionFiller | number): SeperateShapeBody<T>
		genTriStripIndexes()
	}

	export class Rectangle extends PointPair implements ReadonlyRectangle {
		public static defaultValue: ReadonlyRectangle = new Rectangle().initWithAnchor([0, 0], [1, 1]);

		fillWith(value: number) {
			return this.initWithAnchor([value, value], [0, 0])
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
		genShape(di: number = 2, filler: DemenssionFiller | number = 0): SeperateShapeBody<T> {
			let s = new SeperateShapeBody<T>()
			s.vertexes.push([this.blp[0], this.blp[1]])
			s.vertexes.push([this.blp[0], this.blp[1] + this.size[1]])
			s.vertexes.push([this.blp[0] + this.size[0], this.blp[1] + this.size[1]])
			s.vertexes.push([this.blp[0] + this.size[0], this.blp[1]])
			if (di != null) {
				s.changeDimension(di, filler)
			}
			return s
		}

		public genTriStripIndexes() {
			return [1, 0, 2, 3]
		}

		public getTriIndexes() {
			return [1, 0, 2, 2, 0, 3,]
		}
	}
}
