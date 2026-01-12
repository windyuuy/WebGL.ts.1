namespace ogl {
	export let logger = console

	export function assert(cond: any, tip: string = '') {
		if (!cond) {
			console.error(tip)
			alert(tip)
		}
		return cond
	}

	export type c4b = { red: number, green: number, blue: number, alpha: number }
	export let cc4b = (red: number, green: number, blue: number, alpha: number): c4b => {
		return { red: red, green: green, blue: blue, alpha: alpha }
	}
}
