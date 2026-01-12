namespace test_webglsample {
	export function testGltfLoader1() {

		(async function () {
			let loader = new gltfloader.GltfLoader()
			let parser = new gltfloader.GltfParser()
			parser.loader = loader
			{
				let uri = "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/BoxTextured/glTF-Embedded/BoxTextured.gltf"
				let gameWrap = await parser.load(uri)
				console.log(gameWrap)
			}
			{
				let uri = "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/2CylinderEngine/glTF-Embedded/2CylinderEngine.gltf"
				let gameWrap = await parser.load(uri)
				console.log(gameWrap)
			}
		})()
	}
}
