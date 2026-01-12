namespace gltfloader {
	export enum PrimitiveMode {
		POINTS = WebGLRenderingContext.POINTS,
		LINES = WebGLRenderingContext.LINES,
		LINE_LOOP = WebGLRenderingContext.LINE_LOOP,
		LINE_STRIP = WebGLRenderingContext.LINE_STRIP,
		TRIANGLES = WebGLRenderingContext.TRIANGLES,
		TRIANGLE_STRIP = WebGLRenderingContext.TRIANGLE_STRIP,
		TRIANGLE_FAN = WebGLRenderingContext.TRIANGLE_FAN,
	}

	export class AttributeInfo {
		name: string
		mark: string
		accessor: AccessorWrap
		static rtype = 'AttributeInfo'
		static async from(asset: GltfAsset, tinfo: { key: string, value: Interger }, resPool: ResPool) {
			let tobj = new this()
			tobj.mark = tinfo.key
			tobj.name = tinfo.key.toLowerCase()
			tobj.accessor = await AccessorWrap.from(asset, tinfo.value, resPool)
			return tobj
		}

		toTiledBuffer() {
			return this.accessor.toTiledBuffer()
		}
	}

	export interface DefaultAttributes {
		position: AttributeInfo
		normal: AttributeInfo
		texcoord_0: AttributeInfo
		weights_0: AttributeInfo
		joints_0: AttributeInfo
	}

	/**
	 * Geometry to be rendered with the given material.
	 */
	export class Primitive {
		/**
		 * A dictionary object, where each key corresponds to mesh attribute semantic and each value is the index of the accessor containing attribute's data.
		 */
		attributes: { [key: string]: AttributeInfo } = {}
		/**
		 * The index of the accessor that contains the indices.
		 */
		indices: AccessorWrap
		material: Material
		/**
		 * 图元绘制方式
		 */
		mode: PrimitiveMode = PrimitiveMode.TRIANGLES
		/**
		 * key-value 结构，key表示顶点数据类型，只能是 `POSITION`, `NORMAL`, or `TANGENT` 之一，value表示该顶点数据对应的 Accessor 的索引
		 * - An array of Morph Targets, each  Morph Target is a dictionary mapping attributes (only `POSITION`, `NORMAL`, and `TANGENT` supported) to their deviations in the Morph Target.
		 * - A dictionary object specifying attributes displacements in a Morph Target, where each key corresponds to one of the three supported attribute semantic (`POSITION`, `NORMAL`, or `TANGENT`) and each value is the index of the accessor containing the attribute displacements' data.
		 */
		targets: { [key: string]: GlTfId }[]
		extensions: Object
		extras: Object

		static rtype = 'Primitive'
		static async from(asset: GltfAsset, tinfo: MeshPrimitive, resPool: ResPool) {
			let tobj = new this()

			const attributes = tinfo.attributes
			for (let key in attributes) {
				let value = attributes[key]
				let attr = await AttributeInfo.from(asset, { key, value }, resPool)
				tobj.attributes[attr.name] = attr
			}
			tobj.mode = tinfo.mode || tobj.mode
			tobj.targets = tinfo.targets!
			if (tinfo.indices != undefined) {
				tobj.indices = await AccessorWrap.from(asset, tinfo.indices, resPool)
			}
			if (tinfo.material != undefined) {
				tobj.material = await Material.from(asset, tinfo.material, resPool)
			}
			return tobj
		}
	}
}
