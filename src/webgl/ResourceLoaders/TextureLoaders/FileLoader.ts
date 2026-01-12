namespace ogl.TextureLoaders {
	export class FileLoader {
		manager: LoadingManager
		constructor(manager: LoadingManager) {
			this.manager = manager
		}

		load(url: string, callback: Function, onProgress?: Function, onError?: Function) {
			// fs.readFile(url,(err,data)=>{
			// 	callback(data.buffer)
			// })
			flyio.fly.get(url, null, {
				responseType: "arraybuffer"
			}).then((response) => {
				callback(response.data)
			}).catch((err) => {
				console.error(err)
			})
		}
		setPath(path: string) { }
		setResponseType(rtype: string) { }
	}
}
