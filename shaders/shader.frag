#version 450

// NOTE: out attributes of vertex shader must be in's
layout (location = 0) in vec3 final_color;

// NOTE: Pixel color
layout (location = 0) out vec4 out_color;

// NOTE: Must match declaration order of a C struct
layout (push_constant, std430) uniform ShaderConstants {
	mat4 projection;
	mat4 transform;
};

void main() {
	out_color = vec4(final_color, 1.0f);
}
