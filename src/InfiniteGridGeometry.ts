import * as THREE from 'three';

interface InfiniteGridGeometryProps {
  center?: [number, number, number];
}

export default class InfiniteGridGeometry extends THREE.BufferGeometry {
  private _options: InfiniteGridGeometryProps;

  constructor(options: InfiniteGridGeometryProps = {}) {
    super();
    this._options = { ...options };
    this._init();
  }

  _init() {
    const positions = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    const indices = [0, 1, 2, 2, 3, 0];

    this.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
    this.setIndex(indices);
    this.computeBoundingSphere();
  }
}
