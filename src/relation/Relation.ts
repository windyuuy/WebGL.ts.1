
namespace relation {
	export interface Relation {

	}

	export interface IRelationCompat<B> {
		compat<T extends B>(c: new () => T): T & IRelationCompat<B>
	}

	export interface IFiller {
		fill?(...args: any[]): Relation
		seq?(args: any[]): Relation
	}

	export function compat<T extends F, F>(obj: F, c: new () => T): T {
		obj['__proto__'] = c.prototype
		return obj as T
	}

	export function make<T>(c: new () => T, argsMap: Object): T & IRelationCompat<T> {
		let r = new c()

		for (let key in Object.getOwnPropertyNames(argsMap)) {
			r[key] = argsMap[key]
		}

		if (!c.prototype['compat']) {
			c.prototype['compat'] = function (cc: any) {
				return compat(this, cc)
			}
		}

		return r as (T & IRelationCompat<T>)
	}

	export function fill<T extends IFiller>(c: new () => T, ...args: any[]): T & IRelationCompat<T> {
		let r = new c()
		if (args.length > 0) {
			r.fill!(...args)
		}

		if (!c.prototype['compat']) {
			c.prototype['compat'] = function (cc: any) {
				return compat(this, cc)
			}
		}

		return r as (T & IRelationCompat<T>)
	}

	export function seq<T extends IFiller>(c: new () => T, args: any[]): T & IRelationCompat<T> {
		return fill.apply(c, args)
	}

	export function clone<T, F>(c: new () => T, obj: F): T {
		let r = new c()
		for (let key in obj) {
			(r as any)[key] = obj[key]
		}
		return r
	}

}

if (__test__) {

	class AA implements relation.IFiller {
		wef: number = 34

		fill(): relation.Relation {
			return this
		}
	}

	class BB extends AA {
		print() {
			console.log(this.wef)
		}
	}

	let a = relation.fill(AA)
	let b = a.compat(BB)
	b.print()

}
