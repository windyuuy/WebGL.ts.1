namespace ogl {
	export class glAttribute<T>{
		name: string
		constructor(name: string) {
			this.name = name
		}
	}

	export interface glVec {
		veclen: number;
		innertype: string;
	}

	export class glValueType {
		name: string = 'none'
	}
	export class glVFloat extends glValueType implements glVec {
		veclen: number = 1
		innertype: string = 'f'
		name: string = 'float'
	}
	export class glVInt extends glValueType implements glVec {
		veclen: number = 1
		innertype: string = 'i'
		name: string = 'float'
	}
	export class glVec2 extends glValueType implements glVec {
		veclen: number = 2
		innertype: string = 'f'
		name: string = 'vec2'
	}
	export class glVec3 extends glValueType implements glVec {
		veclen: number = 3
		innertype: string = 'f'
		name: string = 'vec3'
	}
	export class glVec4 extends glValueType implements glVec {
		veclen: number = 4
		innertype: string = 'f'
		name: string = 'vec4'
	}
	export class glMat4 extends glValueType {
		name: string = 'mat4'
	}
	export class glSampler2D extends glValueType {
		name: string = 'sampler2D'
	}
	export class glSamplerCube extends glValueType {
		name: string = 'samplerCube'
	}
	export const vfloat = new glVFloat()
	export const vint = new glVInt()
	export const vec2 = new glVec2()
	export const vec3 = new glVec3()
	export const vec4 = new glVec4()
	export const mat4 = new glMat4()
	export const sampler2D = new glSampler2D()
	export const samplerCube = new glSamplerCube()


	export type vfloat = typeof vfloat
	export type vint = typeof vint
	export type vec2 = typeof vec2
	export type vec3 = typeof vec3
	export type vec4 = typeof vec4
	export type mat4 = typeof mat4
	export type sampler2D = typeof sampler2D
	export type samplerCube = typeof samplerCube
}
