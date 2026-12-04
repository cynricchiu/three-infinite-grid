import { Mesh } from 'three';
import InfiniteGridGeometry from './InfiniteGridGeometry';
import type { InfiniteGridMaterialProps } from './InfiniteGridMaterial';
import InfiniteGridMaterial from './InfiniteGridMaterial';

export interface InfiniteGridProps extends InfiniteGridMaterialProps {}

export default class InfiniteGrid extends Mesh {
  declare material: InfiniteGridMaterial;

  constructor(options: InfiniteGridProps = {}) {
    const geometry = new InfiniteGridGeometry();
    const material = new InfiniteGridMaterial(options);
    super(geometry, material);

    this.frustumCulled = false;
  }

  get minorLineColor(): string {
    return this.material.minorLineColor;
  }
  set minorLineColor(value: string) {
    this.material.minorLineColor = value;
  }

  get majorLineColor(): string {
    return this.material.majorLineColor;
  }
  set majorLineColor(value: string) {
    this.material.majorLineColor = value;
  }

  get minorLineWidth(): number {
    return this.material.minorLineWidth;
  }
  set minorLineWidth(value: number) {
    this.material.minorLineWidth = value;
  }

  get majorLineWidth(): number {
    return this.material.majorLineWidth;
  }
  set majorLineWidth(value: number) {
    this.material.majorLineWidth = value;
  }

  get minorGridSize(): [number, number] {
    return this.material.minorGridSize;
  }
  set minorGridSize(value: [number, number]) {
    this.material.minorGridSize = value;
  }

  get majorGridDivisions(): [number, number] {
    return this.material.majorGridDivisions;
  }
  set majorGridDivisions(value: [number, number]) {
    this.material.majorGridDivisions = value;
  }

  get verticalAxisColor(): string {
    return this.material.verticalAxisColor;
  }
  set verticalAxisColor(value: string) {
    this.material.verticalAxisColor = value;
  }

  get horizontalAxisColor(): string {
    return this.material.horizontalAxisColor;
  }
  set horizontalAxisColor(value: string) {
    this.material.horizontalAxisColor = value;
  }

  get axisLineWidth(): number {
    return this.material.axisLineWidth;
  }
  set axisLineWidth(value: number) {
    this.material.axisLineWidth = value;
  }

  get fadeStart(): number {
    return this.material.fadeStart;
  }
  set fadeStart(value: number) {
    this.material.fadeStart = value;
  }

  get minorLineBackColor(): string {
    return this.material.minorLineBackColor;
  }
  set minorLineBackColor(value: string) {
    this.material.minorLineBackColor = value;
  }

  get majorLineBackColor(): string {
    return this.material.majorLineBackColor;
  }
  set majorLineBackColor(value: string) {
    this.material.majorLineBackColor = value;
  }

  get minGridPixel(): number {
    return this.material.minGridPixel;
  }
  set minGridPixel(value: number) {
    this.material.minGridPixel = value;
  }
}
