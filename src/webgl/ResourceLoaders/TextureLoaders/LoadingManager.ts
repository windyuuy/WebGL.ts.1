namespace ogl.TextureLoaders {
	export class LoadingManager {

		isLoading = false;
		itemsLoaded = 0;
		itemsTotal = 0;
		urlModifier: Function

		onStart?: Function
		onLoad?: Function
		onProgress?: Function
		onError?: Function

		constructor(onLoad?: Function, onProgress?: Function, onError?: Function) {
			this.onStart = undefined;
			this.onLoad = onLoad;
			this.onProgress = onProgress;
			this.onError = onError;
		}

		itemStart(url: string) {

			let scope = this
			this.itemsTotal++;

			if (this.isLoading === false) {
				if (scope.onStart !== undefined) {
					scope.onStart(url, this.itemsLoaded, this.itemsTotal);
				}
			}

			this.isLoading = true;

		};

		itemEnd(url: string) {
			this.itemsLoaded++;
			if (this.onProgress !== undefined) {
				this.onProgress(url, this.itemsLoaded, this.itemsTotal);
			}

			if (this.itemsLoaded === this.itemsTotal) {
				this.isLoading = false;
				if (this.onLoad !== undefined) {
					this.onLoad();
				}
			}
		};

		itemError(url: string) {
			if (this.onError !== undefined) {
				this.onError(url);
			}

		};

		resolveURL(url: string) {
			if (this.urlModifier) {
				return this.urlModifier(url);
			}
			return url;
		};

		setURLModifier(transform: Function) {
			this.urlModifier = transform;
			return this;
		};

	}
	export let DefaultLoadingManager = new LoadingManager()
}
