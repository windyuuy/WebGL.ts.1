/// <reference path="./Export.ts" />
let WebGLRC = WebGL2RenderingContext || WebGLRenderingContext

let glTextureStoreFormat = {
    RGB: WebGLRC.RGB,
    RGBA: WebGLRC.RGBA,

    R8: WebGLRC['R8'],
    R16F: WebGLRC['R16F'],
    R32F: WebGLRC['R32F'],
    R8UI: WebGLRC['R8UI'],
    RG8: WebGLRC['RG8'],
    RG16F: WebGLRC['RG16F'],
    RG32F: WebGLRC['RG32F'],
    RGUI: WebGLRC['RGUI'],
    RGB8: WebGLRC['RGB8'] || WebGLRC.RGB,
    SRGB8: WebGLRC['SRGB8'],
    RGB565: WebGLRC['RGB565'],
    R11F_G11F_B10F: WebGLRC['R11F_G11F_B10F'],
    RGB9_E5: WebGLRC['RGB9_E5'],
    RGB16F: WebGLRC['RGB16F'],
    RGB32F: WebGLRC['RGB32F'],
    RGB8UI: WebGLRC['RGB8UI'],
    RGBA8: WebGLRC['RGBA8'] || WebGLRC.RGBA,
    SRGB_APLHA8: WebGLRC['SRGB_APLHA8'],
    RGB5_A1: WebGLRC['RGB5_A1'],
    RGBA4444: WebGLRC['RGBA4444'],
    RGBA16F: WebGLRC['RGBA16F'],
    RGBA32F: WebGLRC['RGBA32F'],
    RGBA8UI: WebGLRC['RGBA8UI'],
    COMPRESSED_R11_EAC: WebGLRC['COMPRESSED_R11_EAC'],
    COMPRESSED_SIGNED_R11_EAC: WebGLRC['COMPRESSED_SIGNED_R11_EAC'],
    COMPRESSED_RG11_EAC: WebGLRC['COMPRESSED_RG11_EAC'],
    COMPRESSED_SIGNED_RG11_EAC: WebGLRC['COMPRESSED_SIGNED_RG11_EAC'],
    COMPRESSED_RGB8_ETC2: WebGLRC['COMPRESSED_RGB8_ETC2'],
    COMPRESSED_RGBA8_ETC2_EAC: WebGLRC['COMPRESSED_RGBA8_ETC2_EAC'],
    COMPRESSED_SRGB8_ETC2: WebGLRC['COMPRESSED_SRGB8_ETC2'],
    COMPRESSED_SRGB8_ALPHA8_ETC2_EAC: WebGLRC['COMPRESSED_SRGB8_ALPHA8_ETC2_EAC'],
    COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2: WebGLRC['COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2'],
    COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2: WebGLRC['COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2'],
    COMPRESSED_RGB_S3TC_DXT1_EXT: WebGLRC['COMPRESSED_RGB_S3TC_DXT1_EXT'],
    COMPRESSED_RGBA_S3TC_DXT1_EXT: WebGLRC['COMPRESSED_RGBA_S3TC_DXT1_EXT'],
    COMPRESSED_RGBA_S3TC_DXT3_EXT: WebGLRC['COMPRESSED_RGBA_S3TC_DXT3_EXT'],
    COMPRESSED_RGBA_S3TC_DXT5_EXT: WebGLRC['COMPRESSED_RGBA_S3TC_DXT5_EXT'],
}

let extendFromWebgl1_2 = (gl) => {
    {
        const ext = gl.getExtension('ANGLE_instanced_arrays')
        gl.drawArraysInstanced = ext.drawArraysInstancedANGLE
        gl.drawElementsInstanced = ext.drawElementsInstancedANGLE
        gl.vertexAttribDivisor = ext.vertexAttribDivisorANGLE
        gl['VERTEX_ATTRIB_ARRAY_DIVISOR'] = ext.VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE
    }
}

let extendExtensions = (gl) => {
    {
        const ext = (
            gl.getExtension('WEBGL_compressed_texture_s3tc') ||
            gl.getExtension('MOZ_WEBGL_compressed_texture_s3tc') ||
            gl.getExtension('WEBKIT_WEBGL_compressed_texture_s3tc')
        )
        if (ext) {
            gl['COMPRESSED_RGB_S3TC_DXT1_EXT'] = ext.COMPRESSED_RGB_S3TC_DXT1_EXT
            gl['COMPRESSED_RGBA_S3TC_DXT1_EXT'] = ext.COMPRESSED_RGBA_S3TC_DXT1_EXT
            gl['COMPRESSED_RGBA_S3TC_DXT3_EXT'] = ext.COMPRESSED_RGBA_S3TC_DXT3_EXT
            gl['COMPRESSED_RGBA_S3TC_DXT5_EXT'] = ext.COMPRESSED_RGBA_S3TC_DXT5_EXT
        }
    }
}
{
    let _ogl = ogl || {}

    const merge = (a, b) => {
        for (let key in b) {
            a[key] = b[key]
        }
    }

    merge(_ogl, {
        WebGLRC,
        glTextureStoreFormat,
        extendFromWebgl1_2,
        extendExtensions,
    })

}