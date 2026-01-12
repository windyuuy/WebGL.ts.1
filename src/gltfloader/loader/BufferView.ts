
namespace gltfloader {

	export enum BufferTarget {
		ARRAY_BUFFER = WebGLRenderingContext.ARRAY_BUFFER,
		ELEMENT_ARRAY_BUFFER = WebGLRenderingContext.ELEMENT_ARRAY_BUFFER,
	}
	/**
	 * 从buffer中指定提取段落，并指定上传时所用的布局方式
	 * 因此存在以下属性：
	 * - byteOffset
	 * - byteLength
	 * - byteStride
	 * - target
	 */
	export class BufferView implements IResObj {
		index: number;
		buffer: DataBuffer
		byteOffset: Interger = 0
		byteLength: Interger = 0
		byteStride: Interger = 0
		/**
		 * The target that the GPU buffer should be bound to.
		 * - @values: ARRAY_BUFFER / ELEMENT_ARRAY_BUFFER and etc.
		 */
		target: BufferTarget
		name: string
		extensions: Object
		extras: Object

		static rtype = 'BufferView'
		static async from(asset: GltfAsset, id: GlTfId, resPool: ResPool) {
			let item = resPool.getItem(this.rtype, id)
			if (item) { return item }

			let tobj = new this()
			tobj.index = id
			resPool.addItem(this.rtype, id, tobj)
			let tinfo = asset.gltf.bufferViews![id]

			tobj.name = tinfo.name
			tobj.byteLength = tinfo.byteLength
			if (tinfo.byteOffset != undefined) {
				tobj.byteOffset = tinfo.byteOffset
			}
			if (tinfo.byteStride != undefined) {
				tobj.byteStride = tinfo.byteStride
			}
			if (tinfo.target != undefined) {
				tobj.target = tinfo.target
			}
			tobj.buffer = await DataBuffer.from(asset, tinfo.buffer, resPool)
			return tobj
		}

		toTiledBuffer() {
			return new Float32Array(this.buffer.data.slice(this.byteOffset, this.byteOffset + this.byteLength))
		}
	}
}
