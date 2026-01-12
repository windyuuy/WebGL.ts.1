namespace ogl {
	export class BasicConst {
		get PI(): string {
			return `
		const float PI = 3.14159265359;
		`.trim()
		}
	}

	export const basicConst = new BasicConst()

	export class BlendFuncs {
		get multiply(): string {
			return `
		vec4 blendMultiply(vec4 a,vec4 b){
			return a*b;
		}
		`.trim()
		}

		get opacity(): string {
			return `
		vec4 blendOpacity(vec4 a,vec4 b){
			return vec4(a.rgb*b.a+b.rgb*(1-b.a),b.a)
		}
		`.trim()
		}
	}
	export const blendfuncs = new BlendFuncs()

	export class PBRFuncs {
		get DistributionGGX(): string {
			return `
		float DistributionGGX(vec3 N, vec3 H, float roughness)
		{
			const float PI = 3.1415926535897932384626433832795028841971;
			float a = roughness*roughness;
			float a2 = a*a;
			float NdotH = max(dot(N, H), 0.0);
			float NdotH2 = NdotH*NdotH;

			float nom   = a2;
			float denom = (NdotH2 * (a2 - 1.0) + 1.0);
			denom = PI * denom * denom;

			return nom / max(denom, 0.001); // prevent divide by zero for roughness=0.0 and NdotH=1.0
		}
		`.trim()
		}

		get GeometrySchlickGGX(): string {
			return `
		float GeometrySchlickGGX(float NdotV, float roughness)
		{
			float r = (roughness + 1.0);
			float k = (r*r) / 8.0;

			float nom   = NdotV;
			float denom = NdotV * (1.0 - k) + k;

			return nom / denom;
		}
		`.trim()
		}

		get GeometrySmith(): string {
			return `
		float GeometrySmith(vec3 N, vec3 V, vec3 L, float roughness)
		{
			float NdotV = max(dot(N, V), 0.0);
			float NdotL = max(dot(N, L), 0.0);
			float ggx2 = GeometrySchlickGGX(NdotV, roughness);
			float ggx1 = GeometrySchlickGGX(NdotL, roughness);

			return ggx1 * ggx2;
		}
		`.trim()
		}

		get fresnelSchlick(): string {
			return `
		vec3 fresnelSchlick(float cosTheta, vec3 F0)
		{
			return F0 + (1.0 - F0) * pow(1.0 - cosTheta, 5.0);
		}
		`.trim()
		}

		get cookTorranceBDRF(): string {
			return `
		vec3 cookTorranceBDRF(vec3 N, vec3 V, vec3 L,vec3 albedo, float roughness, vec3 F0,float metallic){
			vec3 H = normalize(V + L);
			F0=mix(F0,albedo,metallic);

			// Cook-Torrance BRDF
			float NDF = DistributionGGX(N, H, roughness);   
			float G   = GeometrySmith(N, V, L, roughness);      
			vec3 F    = fresnelSchlick(clamp(dot(H, V), 0.0, 1.0), F0);
				
			vec3 nominator    = NDF * G * F; 
			float denominator = 4.0 * max(dot(N, V), 0.0) * max(dot(N, L), 0.0);
			vec3 specular = nominator / max(denominator, 0.001); // prevent divide by zero for NdotV=0.0 or NdotL=0.0

			// kS is equal to Fresnel
			vec3 kS = F;
			// for energy conservation, the diffuse and specular light can't
			// be above 1.0 (unless the surface emits light); to preserve this
			// relationship the diffuse component (kD) should equal 1.0 - kS.
			vec3 kD = vec3(1.0) - kS;
			// multiply kD by the inverse metalness such that only non-metals 
			// have diffuse lighting, or a linear blend if partly metal (pure metals
			// have no diffuse light).
			kD *= 1.0 - metallic;	  
			vec3 fr=(kD * albedo / PI + specular);

			return fr;
		}
		`.trim()
		}

	}

	export const pbrFuncs = new PBRFuncs()
}
