
namespace gltfloader {

	export enum ComponentType {
		BYTE = WebGLRenderingContext.BYTE,
		UNSIGNED_BYTE = WebGLRenderingContext.UNSIGNED_BYTE,
		SHORT = WebGLRenderingContext.SHORT,
		UNSIGNED_SHORT = WebGLRenderingContext.UNSIGNED_SHORT,
		UNSIGNED_INT = WebGLRenderingContext.UNSIGNED_INT,
		FLOAT = WebGLRenderingContext.FLOAT,
	}

	export type AttributeType =
		"SCALAR" |
		"VEC2" |
		"VEC3" |
		"VEC4" |
		"MAT2" |
		"MAT3" |
		"MAT4"

	/**
	 * 指定数据的读取方式，相当于 vertexAttribPointer 的读取规则。可以用于确定 a_Position、indecies等如何从缓冲对象中读取数据。
	 */
	export class AccessorWrap implements IResObj {
		index: number;
		bufferView: BufferView
		byteOffset: Interger = 0
		/**
		 * The datatype of components in the attribute.
		 * @value: BYTE / UNSIGNED_BYTE / SHORT / UNSIGNED_SHORT / UNSIGNED_INT / FLOAT and etc.
		 */
		componentType: ComponentType
		normalized: boolean = false
		count: Interger
		/**
		 * 指定数据类型
		 */
		type: AttributeType
		/**
		 * Maximum value of each component in this attribute.  Array elements must be treated as having the same data type as accessor's `componentType`. Both min and max arrays have the same length.  The length is determined by the value of the type property; it can be 1, 2, 3, 4, 9, or 16.\n\n`normalized` property has no effect on array values: they always correspond to the actual values stored in the buffer. When accessor is sparse, this property must contain max values of accessor data with sparse substitution applied.
		 */
		// max: AttributeValue
		/**
		 * Minimum value of each component in this attribute.  Array elements must be treated as having the same data type as accessor's `componentType`. Both min and max arrays have the same length.  The length is determined by the value of the type property; it can be 1, 2, 3, 4, 9, or 16.\n\n`normalized` property has no effect on array values: they always correspond to the actual values stored in the buffer. When accessor is sparse, this property must contain min values of accessor data with sparse substitution applied.
		 */
		// min: AttributeValue
		/**
		 * 指定稀疏访问器（两个数据块只是几个顶点数据不同的情况下才会用。）
		 */
		sparse: AccessorSparseWrap
		name: string
		extensions: Object
		extras: Object

		static WEBGL_COMPONENT_TYPES = {
			5120: Int8Array,
			5121: Uint8Array,
			5122: Int16Array,
			5123: Uint16Array,
			5125: Uint32Array,
			5126: Float32Array
		}

		static WEBGL_TYPE_SIZES = {
			'SCALAR': 1,
			'VEC2': 2,
			'VEC3': 3,
			'VEC4': 4,
			'MAT2': 4,
			'MAT3': 9,
			'MAT4': 16
		}


		static rtype = 'AccessorWrap'
		static async from(asset: GltfAsset, id: GlTfId, resPool: ResPool) {
			let item = resPool.getItem(this.rtype, id)
			if (item) { return item }

			let tobj = new this()
			tobj.index = id
			resPool.addItem(this.rtype, id, tobj)

			let tinfo = asset.gltf.accessors![id]
			tobj.type = tinfo.type as AttributeType
			tobj.count = tinfo.count
			if (tinfo.bufferView != undefined) {
				tobj.bufferView = await BufferView.from(asset, tinfo.bufferView, resPool)
			}
			if (tinfo.byteOffset != undefined) {
				tobj.byteOffset = tinfo.byteOffset
			}
			if (tinfo.normalized != undefined) {
				tobj.normalized = tinfo.normalized
			}
			tobj.componentType = tinfo.componentType
			if (tinfo.sparse) {
				tobj.sparse = await AccessorSparseWrap.from(asset, tinfo.sparse, resPool)
			}

			return tobj
		}

		toTiledBuffer(): ArrayBufferLike & ArrayLike<number> {
			let TypedArray = AccessorWrap.WEBGL_COMPONENT_TYPES[this.componentType]
			let itemSize = AccessorWrap.WEBGL_TYPE_SIZES[this.type]
			let array = new TypedArray(this.bufferView.buffer.data, this.byteOffset + this.bufferView.byteOffset, this.count * itemSize);
			return array
		}
	}

}
