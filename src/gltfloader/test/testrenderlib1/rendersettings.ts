
namespace testrenderlib {
	const renderContextParams: ogl.RenderContextParams = {
		color: ogl.cc4b(0.0, 0.0, 0.0, 1.0),
		depth: 1.0,
	}

	const canvasSettings = {
		width: 300,
		height: 300,
	}

	export class RenderSettings {
		renderContextParams = renderContextParams
		canvasSettings = canvasSettings
	}
}
