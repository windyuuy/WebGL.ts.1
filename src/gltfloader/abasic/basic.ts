
namespace gltfloader {
	export const { vec2, mat2, vec3, vec4, mat3, mat4, quat } = glmatrix
	export type vec2 = glmatrix.vec2
	export type mat2 = glmatrix.mat2
	export type vec3 = glmatrix.vec3
	export type vec4 = glmatrix.vec4
	export type mat3 = glmatrix.mat3
	export type mat4 = glmatrix.mat4
	export type quat = glmatrix.quat

	export type Interger = number
	export const Vector2 = vec2
	export const Vector3 = vec3
	export const Vector4 = vec4
	export type VectorN = vec2 | vec3 | vec4
	export const Matrix2 = mat2
	export const Matrix3 = mat3
	export const Matrix4 = mat4
	export const Quaternion = quat

	export type AttributeValue = number | vec2 | vec3 | vec4 | mat2 | mat3 | mat4
	export const Color3 = Vector3
	export const Color4 = Vector4

	export type Vector2 = vec2
	export type Vector3 = vec3
	export type Vector4 = vec4
	export type Matrix2 = mat2
	export type Matrix3 = mat3
	export type Matrix4 = mat4
	export type Quaternion = quat
	export type Color3 = Vector3
	export type Color4 = Vector4

	export type GltfAsset = gltf_loader_ts.GltfAsset
	export type GlTfId = gltf_loader_ts.GlTfId
	export type GltfLoader = gltf_loader_ts.GltfLoader
	export const GltfLoader = gltf_loader_ts.GltfLoader

	export type AccessorSparse = gltf.AccessorSparse
	export type AccessorSparseIndices = gltf.AccessorSparseIndices
	export type AccessorSparseValues = gltf.AccessorSparseValues
	export type MaterialNormalTextureInfo = gltf.MaterialNormalTextureInfo
	export type TextureInfo = gltf.TextureInfo
	export type MaterialOcclusionTextureInfo = gltf.MaterialOcclusionTextureInfo
	export type MaterialPbrMetallicRoughness = gltf.MaterialPbrMetallicRoughness
	export type CameraOrthographic = gltf.CameraOrthographic
	export type CameraPerspective = gltf.CameraPerspective
	export type Scene = gltf.Scene
	export type Node = gltf.Node
	export type MeshPrimitive = gltf.MeshPrimitive

}
