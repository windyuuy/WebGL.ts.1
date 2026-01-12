namespace ogl {
	export const glTextureFilterMethod = {

		[WebGLRC.NEAREST]: 'NEAREST',
		[WebGLRC.LINEAR]: 'LINEAR',
		[WebGLRC.NEAREST_MIPMAP_NEAREST]: 'NEAREST_MIPMAP_NEAREST',
		[WebGLRC.NEAREST_MIPMAP_LINEAR]: 'NEAREST_MIPMAP_LINEAR',
		[WebGLRC.LINEAR_MIPMAP_NEAREST]: 'LINEAR_MIPMAP_NEAREST',
		[WebGLRC.LINEAR_MIPMAP_LINEAR]: 'LINEAR_MIPMAP_LINEAR',

		NEAREST: WebGLRC.NEAREST,
		LINEAR: WebGLRC.LINEAR,
		NEAREST_MIPMAP_NEAREST: WebGLRC.NEAREST_MIPMAP_NEAREST,
		NEAREST_MIPMAP_LINEAR: WebGLRC.NEAREST_MIPMAP_LINEAR,
		LINEAR_MIPMAP_NEAREST: WebGLRC.LINEAR_MIPMAP_NEAREST,
		LINEAR_MIPMAP_LINEAR: WebGLRC.LINEAR_MIPMAP_LINEAR,

	}

	// generateMipmap 时的贴图颜色插值缩小方法
	// 你可以为纹理选择不同的贴图筛选条件来控制WebGL的插值， 一共有这 6 种模式
	// NEAREST = 从最大的贴图中选择 1 个像素
	// LINEAR = 从最大的贴图中选择4个像素然后混合
	// NEAREST_MIPMAP_NEAREST = 选择最合适的贴图，然后从上面找到一个像素
	// LINEAR_MIPMAP_NEAREST = 选择最合适的贴图，然后取出 4 个像素进行混合
	// NEAREST_MIPMAP_LINEAR = 选择最合适的两个贴图，从每个上面选择 1 个像素然后混合
	// LINEAR_MIPMAP_LINEAR = 选择最合适的两个贴图，从每个上选择 4 个像素然后混合
	// TEXTURE_MIN_FILTER 是当绘制的比最大贴图小的时候。 TEXTURE_MAG_FILTER 是绘制的比最大的贴图大的时候。
	// 对于 TEXTURE_MAG_FILTER 只有 NEAREST 和 LINEAR 两个可选设置。

	export type TextureFilterMethod =
		'NEAREST'
		| 'LINEAR'
		| 'NEAREST_MIPMAP_NEAREST'
		| 'NEAREST_MIPMAP_LINEAR'
		| 'LINEAR_MIPMAP_NEAREST'
		| 'LINEAR_MIPMAP_LINEAR'

	export enum glTextureWrapMethod {
		REPEAT = WebGLRC.REPEAT,
		MIRRORED_REPEAT = WebGLRC.MIRRORED_REPEAT,
		CLAMP_TO_EDGE = WebGLRC.CLAMP_TO_EDGE,
	}

	// https://blog.csdn.net/elong_2009/article/details/12744057
	// 在使用纹理的时候，有时候会出现超过纹理边界的问题，GL_TEXTURE_WRAP系列参数用来设置当这些超出边界时应该怎样处理。
	// GL_REPEAT,重复边界的纹理。
	// GL_CLAMP采用这种模式是，opengl就在一个2X2的加权纹理单元数组中使用取自边框的纹理单元。这时候的边框如果没有设置的话，应该就是原纹理的边界的像素值。
	// GL_CLAMP_TO_EDGE，在这种模式下，边框始终被忽略。位于纹理边缘或者靠近纹理边缘的纹理单元将用于纹理计算，但不使用纹理边框上的纹理单元。在实验中，不管有没有设置边框，都与与上面的GL_CLAMP结果相同。在下面的参考文献中给了一个解释：因为很多硬件并不支持边界处理，所以实现GL_CLAMP_TP_EDGE和GL_CLAMP的效果好象是一样的。
	// GL_CLAMP_TO_BORDER如果纹理坐标位于范围[0,1]之外，那么只用边框纹理单元（如果没有边框，则使用常量边框颜色，我想常量边框颜色就是黑色）用于纹理。在靠近纹理坐标边缘的地方，无论是边框还是纹理内部都可能根据一个2X2的数组进行采样。
	// 在GL_CLAMP_TO_BORDER的基础上使用代码[glTexParameterfv( GL_TEXTURE_2D, GL_TEXTURE_BORDER_COLOR, color)]设置GL_TEXTURE_BORDER_COLOR（设置边框颜色为红色）
	export type TextureWrapMethod =
		'REPEAT'
		| 'MIRRORED_REPEAT'
		| 'CLAMP_TO_EDGE'

	// 处理图像不是2^n问题：
	// 解决这个问题只需要将包裹模式设置为 CLAMP_TO_EDGE 并且通过设置过滤器为 LINEAR or NEAREST 来关闭贴图映射
}
