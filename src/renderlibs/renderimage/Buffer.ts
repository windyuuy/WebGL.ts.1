
namespace renderlib {
	export class BufferViewMap implements IAsset {
		index: number
		bufferId: number = 0
		bufferViewId: AssetId = 0
	}

	export class Accessor implements IAsset {
		index: number
		bufferId: number = 0
		byteOffset: number = 0
		byteLength: number = 0
		byteStride: number = 0
	}
}
