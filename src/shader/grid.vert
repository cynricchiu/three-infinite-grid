uniform mat4 uViewMatrixInverse;
uniform mat4 uProjectionMatrixInverse;

varying vec3 vWorldDir;

const vec2 vertexList[4] = vec2[](
    vec2(0., 0.),
    vec2(1., 0.),
    vec2(1., 1.),
    vec2(0., 1.));

void main() {
    // full-screen quad
    vec2 pos = vertexList[gl_VertexID % 4];
    pos = pos * 2. - 1.;
    gl_Position = vec4(pos, 0., 1.);

    // compute the ray direction from the camera through each screen corner
    vec2 ndcXY = pos.xy;
    vec4 nearPt = uViewMatrixInverse * uProjectionMatrixInverse * vec4(ndcXY, -1., 1.);
    nearPt /= nearPt.w;
    vec4 farPt = uViewMatrixInverse * uProjectionMatrixInverse * vec4(ndcXY, 1., 1.);
    farPt /= farPt.w;
    vWorldDir = farPt.xyz - nearPt.xyz;
}