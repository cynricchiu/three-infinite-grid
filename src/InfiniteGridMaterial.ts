import * as THREE from 'three';
import frag_grid from './shader/grid.frag';
import vert_grid from './shader/grid.vert';

export interface InfiniteGridMaterialProps {
  minorLineColor?: string;
  majorLineColor?: string;
  minorLineWidth?: number;
  majorLineWidth?: number;
  horizontalAxisColor?: string;
  verticalAxisColor?: string;
  axisLineWidth?: number;
  minorGridSize?: [number, number]; // in world coordinates
  majorGridDivisions?: [number, number]; // based in minor grid number
  fadeStart?: number; // fraction of the visible range where fade starts (0~1, default 0.8); fully transparent at the horizon
  minorLineBackColor?: string; // minor line color when viewed from below (back face)
  majorLineBackColor?: string; // major line color when viewed from below (back face)
  minGridPixel?: number; // fade out a grid cell when it's smaller than this many pixels on screen (anti-moiré), default 2.0
}

const defaultProps: Required<InfiniteGridMaterialProps> = {
  minorLineColor: '#888888',
  majorLineColor: '#bbbbbb',
  minorLineBackColor: '#4e69e1',
  majorLineBackColor: '#1E90FF',
  minorLineWidth: 1.0,
  majorLineWidth: 2.0,
  verticalAxisColor: '#ff4466',
  horizontalAxisColor: '#4466ff',
  axisLineWidth: 2.0,
  minorGridSize: [1.0, 1.0],
  majorGridDivisions: [5, 5],
  fadeStart: 0.8,
  minGridPixel: 2.0
};

export default class InfiniteGridMaterial extends THREE.ShaderMaterial {
  private _options: InfiniteGridMaterialProps;
  private _minorLineWidth: number;
  private _majorLineWidth: number;
  private _axisLineWidth: number;

  constructor(options: InfiniteGridMaterialProps = {}) {
    const merged = { ...defaultProps, ...options };

    const uniforms = {
      uViewMatrixInverse: { value: new THREE.Matrix4() },
      uProjectionMatrixInverse: { value: new THREE.Matrix4() },
      uMinorLineColor: { value: new THREE.Color(merged.minorLineColor) },
      uMajorLineColor: { value: new THREE.Color(merged.majorLineColor) },
      uMinorLineBackColor: { value: new THREE.Color(merged.minorLineBackColor) },
      uMajorLineBackColor: { value: new THREE.Color(merged.majorLineBackColor) },
      uMinorLineWidth: { value: merged.minorLineWidth },
      uMajorLineWidth: { value: merged.majorLineWidth },
      uHorizontalAxisColor: { value: new THREE.Color(merged.horizontalAxisColor) },
      uVerticalAxisColor: { value: new THREE.Color(merged.verticalAxisColor) },
      uAxisLineWidth: { value: merged.axisLineWidth },
      uMinorGridSize: { value: new THREE.Vector2().fromArray(merged.minorGridSize) },
      uMajorGridDivisions: { value: new THREE.Vector2().fromArray(merged.majorGridDivisions) },
      uFadeStart: { value: merged.fadeStart },
      uMinGridPixel: { value: merged.minGridPixel }
    };

    super({
      uniforms,
      vertexShader: vert_grid,
      fragmentShader: frag_grid,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: true,
      depthTest: true
    });

    this._options = { ...merged };
    this._minorLineWidth = merged.minorLineWidth;
    this._majorLineWidth = merged.majorLineWidth;
    this._axisLineWidth = merged.axisLineWidth;
  }

  // update uniforms before each frame renders
  onBeforeRender = (
    renderer: THREE.WebGLRenderer,
    _scene: THREE.Scene,
    camera: THREE.Camera,
    _geometry: THREE.BufferGeometry,
    _object: THREE.Object3D,
    _group: THREE.Group
  ) => {
    this.uniforms.uViewMatrixInverse.value.copy(camera.matrixWorld);
    this.uniforms.uProjectionMatrixInverse.value.copy(camera.projectionMatrixInverse);

    // scale line widths (specified in CSS pixels) by the device pixel ratio
    const pr = renderer.getPixelRatio();
    this.uniforms.uMinorLineWidth.value = this._minorLineWidth * pr;
    this.uniforms.uMajorLineWidth.value = this._majorLineWidth * pr;
    this.uniforms.uAxisLineWidth.value = this._axisLineWidth * pr;
  };

  get minorLineColor(): string {
    return `#${this.uniforms.uMinorLineColor.value.getHexString()}`;
  }
  set minorLineColor(value: string) {
    this.uniforms.uMinorLineColor.value.set(value);
  }

  get majorLineColor(): string {
    return `#${this.uniforms.uMajorLineColor.value.getHexString()}`;
  }
  set majorLineColor(value: string) {
    this.uniforms.uMajorLineColor.value.set(value);
  }

  get minorLineBackColor(): string {
    return `#${this.uniforms.uMinorLineBackColor.value.getHexString()}`;
  }
  set minorLineBackColor(value: string) {
    this.uniforms.uMinorLineBackColor.value.set(value);
  }

  get majorLineBackColor(): string {
    return `#${this.uniforms.uMajorLineBackColor.value.getHexString()}`;
  }
  set majorLineBackColor(value: string) {
    this.uniforms.uMajorLineBackColor.value.set(value);
  }

  get verticalAxisColor(): string {
    return `#${this.uniforms.uVerticalAxisColor.value.getHexString()}`;
  }
  set verticalAxisColor(value: string) {
    this.uniforms.uVerticalAxisColor.value.set(value);
  }

  get horizontalAxisColor(): string {
    return `#${this.uniforms.uHorizontalAxisColor.value.getHexString()}`;
  }
  set horizontalAxisColor(value: string) {
    this.uniforms.uHorizontalAxisColor.value.set(value);
  }

  get minorGridSize(): [number, number] {
    const v = this.uniforms.uMinorGridSize.value;
    return [v.x, v.y];
  }
  set minorGridSize(value: [number, number]) {
    this.uniforms.uMinorGridSize.value.set(value[0], value[1]);
  }

  get majorGridDivisions(): [number, number] {
    const v = this.uniforms.uMajorGridDivisions.value;
    return [v.x, v.y];
  }
  set majorGridDivisions(value: [number, number]) {
    this.uniforms.uMajorGridDivisions.value.set(Math.floor(value[0]), Math.floor(value[1]));
  }

  get minorLineWidth(): number {
    return this._minorLineWidth;
  }
  set minorLineWidth(value: number) {
    this._minorLineWidth = value;
  }

  get majorLineWidth(): number {
    return this._majorLineWidth;
  }
  set majorLineWidth(value: number) {
    this._majorLineWidth = value;
  }

  get axisLineWidth(): number {
    return this._axisLineWidth;
  }
  set axisLineWidth(value: number) {
    this._axisLineWidth = value;
  }

  get fadeStart(): number {
    return this.uniforms.uFadeStart.value;
  }
  set fadeStart(value: number) {
    this.uniforms.uFadeStart.value = value;
  }

  get minGridPixel(): number {
    return this.uniforms.uMinGridPixel.value;
  }
  set minGridPixel(value: number) {
    this.uniforms.uMinGridPixel.value = value;
  }
}
