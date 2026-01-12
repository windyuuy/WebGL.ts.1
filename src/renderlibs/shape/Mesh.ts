
namespace renderlib {
	export type StrTypeMap<T> = { [key: string]: T }
	export class SeperateShapeMapper<T extends number[]> {
		public toArray(shapeBody: SeperateShapeBody<T>): number[] {
			return [];
		}
	}

	export interface TilableAttr {
		toArray(): number[]
	}

	export interface AttrShape<T extends TilableAttr = TilableAttr> {
		getShape(): T
	}

	export interface AttrNormal<T extends TilableAttr = TilableAttr> {
		getNormal(): T
	}

	export interface AttrTexCoods<T extends TilableAttr = TilableAttr> {
		getTexCoods(): T[]
	}

	export interface AttrShape<T extends TilableAttr = TilableAttr> {
		getShape(): T
	}

	export type V3 = [number, number, number]
	export class Mesh3D {
		protected shapeBody: SeperateShapeBody<V3>;
		protected attrMaps: StrTypeMap<SeperateShapeMapper<V3>> = {};

		public updateBuffers(): void {
		}

		public uploadToAttrs(vdeclare: ogl.SourceDeclear): void {

		}
	}
}
