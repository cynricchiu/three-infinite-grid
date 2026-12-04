uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

uniform vec3 uMinorLineColor;
uniform vec3 uMajorLineColor;
uniform vec3 uMinorLineBackColor;
uniform vec3 uMajorLineBackColor;
uniform float uMinorLineWidth;
uniform float uMajorLineWidth;
uniform vec3 uHorizontalAxisColor;
uniform vec3 uVerticalAxisColor;
uniform float uAxisLineWidth;
uniform vec2 uMinorGridSize;
uniform vec2 uMajorGridDivisions;
uniform float uFadeStart;
uniform float uMinGridPixel;

varying vec3 vWorldDir;

void main() {
    vec3 rayDir = normalize(vWorldDir);

    // discard fragment when the ray is parallel to the xz plane
    if (abs(rayDir.y) <= 1e-6) {
        discard;
    }

    // P(t) = O + t * Dir, intersect with the xz plane, discard fragments behind the camera
    vec3 originPt = cameraPosition;
    float t = -originPt.y / rayDir.y;
    if (t <= 0.) {
        discard;
    }

    // compute the fragment's world-space position
    vec3 worldPt = originPt + t * rayDir;

    // grid coordinate (world units), +0.5 shifts grid lines onto .5 for easier floor()
    vec2 gridCoord = worldPt.xz / uMinorGridSize.xy + .5;
    // index of the nearest grid line
    ivec2 lineIndex = ivec2(floor(gridCoord));
    // normalized distance to the nearest grid line: 0 = on the line, 1 = cell center
    vec2 lineDist = abs(.5 - fract(gridCoord)) * 2.;

    // screen-space frequency: grid cells per pixel; larger freq = denser cells = more moiré
    vec2 freq = fwidth(gridCoord);
    vec2 gridPixels = 1. / freq;  // pixels per grid cell (= 1/freq)

    // anti-moiré strategy 1: smaller elevation angle = farther from the grid center
    float radDis = 1. - abs(rayDir.y);
    float viewFade = 1. - smoothstep(uFadeStart, 1., radDis);

    // anti-moiré strategy 2: fade out when a grid cell is smaller than minGridPixel pixels
    vec2 minorMoireFade = smoothstep(0., uMinGridPixel, gridPixels);
    vec2 majorMoireFade = smoothstep(0., uMinGridPixel, gridPixels * uMajorGridDivisions);  // major cell = majorGridDivisions minor cells, fades out later

    // front and back have different colors; rayDir.y > 0 means the back face
    float isBack = step(0., rayDir.y);

    vec2 lineWidth;
    vec3 lineColor[2];
    vec2 lineFade;
    for (int i = 0; i < 2; i++) {
        if (lineIndex[i] == 0) {
            // axis line
            lineWidth[i] = uAxisLineWidth;
            // i=0: horizontal axis, i=1: vertical axis
            lineColor[i] = mix(uHorizontalAxisColor, uVerticalAxisColor, float(i));
            lineFade[i] = viewFade;
        } else if (mod(float(lineIndex[i]), uMajorGridDivisions[i]) == 0.) {
            // major line
            lineWidth[i] = uMajorLineWidth;
            lineColor[i] = mix(uMajorLineColor, uMajorLineBackColor, isBack);
            lineFade[i] = viewFade * majorMoireFade[i];
        } else {
            // minor line
            lineWidth[i] = uMinorLineWidth;
            lineColor[i] = mix(uMinorLineColor, uMinorLineBackColor, isBack);
            lineFade[i] = viewFade * minorMoireFade[i];
        }
    }

    // anti-aliasing
    vec2 lineMask = 1. - clamp(lineDist / (freq * lineWidth), 0., 1.);

    vec2 blend = lineMask * lineFade;

    // avoid over-accumulating color and alpha at line crossings
    vec3 finalColor = max(lineColor[0] * blend.x, lineColor[1] * blend.y);
    float alpha = max(blend.x, blend.y);

    gl_FragColor = vec4(finalColor, alpha);

    // write depth (NDC z in [-1,1] mapped to window depth [0,1])
    vec4 clipPt = projectionMatrix * modelViewMatrix * vec4(worldPt, 1.);
    float ndcZ = clipPt.z / clipPt.w;
    gl_FragDepth = ndcZ * .5 + .5;
}
