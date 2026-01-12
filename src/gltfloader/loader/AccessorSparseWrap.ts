
namespace gltfloader {

	export class AccessorSparseIndex {
		bufferView: BufferView
		byteOffset: Interger
		componentType: Interger
		extensions: Object
		extras: Object

		static async from(asset: GltfAsset, tinfo: AccessorSparseIndices, resPool: ResPool) {
			let tobj = new this()
			tobj.bufferView = await BufferView.from(asset, tinfo.bufferView, resPool)
			if (tinfo.byteOffset != undefined) {
				tobj.byteOffset = tinfo.byteOffset
			}
			tobj.componentType = tinfo.componentType
			return tobj
		}
	}

	export class AccessorSparseValue {
		bufferView: BufferView
		byteOffset: Interger = 0
		extensions: Object
		extras: Object

		static async from(asset: GltfAsset, tinfo: AccessorSparseValues, resPool: ResPool) {
			let tobj = new this()
			tobj.bufferView = await BufferView.from(asset, tinfo.bufferView, resPool)
			if (tinfo.byteOffset != undefined) {
				tobj.byteOffset = tinfo.byteOffset
			}
			return tobj
		}
	}

	/**
	 * 稀疏访问器
	 * - 在2.0版中，glTF引入了稀疏访问器的概念。这是一种特殊的数据表示形式，允许非常紧凑地存储只有几个不同条目的多个数据块。例如，当存在包含顶点位置的几何数据时，该几何数据可用于多个对象。这可以通过引用来自两个对象的相同访问器来实现。如果两个对象的顶点位置基本相同，只是几个顶点不太同，则不必将整个几何数据存储两次。相反，可以只存储一次数据，并使用稀疏访问器只存储第二个对象不同的顶点位置。
	 */
	export class AccessorSparseWrap {
		count: Interger
		/**
		 * 指定要替换的目标数据索引
		 */
		indices: AccessorSparseIndex
		/**
		 * 指定要替换的数据值来源
		 */
		values: AccessorSparseValue
		extensions: Object
		extras: Object

		static rtype = 'AccessorSparseWrap'
		static async from(asset: GltfAsset, tinfo: AccessorSparse, resPool: ResPool) {
			let tobj = new this()
			tobj.count = tinfo.count
			tobj.indices = await AccessorSparseIndex.from(asset, tinfo.indices, resPool)
			tobj.values = await AccessorSparseValue.from(asset, tinfo.values, resPool)
			return tobj
		}
	}

}
