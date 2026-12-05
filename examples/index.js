import GUI from 'lil-gui';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import { InfiniteGrid } from '../dist/index.js';

const canvas = document.querySelector('#container');
const { width, height } = canvas.getBoundingClientRect();
const pixelRatio = window.devicePixelRatio > 1 ? 2 : 1;
const renderer = new THREE.WebGLRenderer({ antialias: true, canvas: canvas });
renderer.setPixelRatio(pixelRatio);
renderer.setSize(width, height);

const camera = new THREE.PerspectiveCamera(30, width / height, 1, 3000);
camera.position.set(0, 100, 0);
camera.lookAt(0, 0, 0);

const controls = new OrbitControls(camera, renderer.domElement);
controls.mouseButtons = {
  LEFT: THREE.MOUSE.PAN,
  MIDDLE: THREE.MOUSE.DOLLY,
  RIGHT: THREE.MOUSE.ROTATE
};
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.target.set(0, 0, 0);
controls.update();

const scene = new THREE.Scene();

const axesHelper = new THREE.AxesHelper(10);
scene.add(axesHelper);
const box = new THREE.Mesh(
  new THREE.BoxGeometry(6, 2, 4),
  new THREE.MeshBasicMaterial({ color: '#00ffbf', transparent: true, opacity: 0.5 })
);
box.position.set(20, 1, 20);
scene.add(box);

const infiniteGrid = new InfiniteGrid({
  minorLineColor: '#888888',
  majorLineColor: '#bbbbbb',
  minorLineBackColor: '#97baa4',
  majorLineBackColor: '#91d4c2',
  minorLineWidth: 2.0,
  majorLineWidth: 4.0,
  verticalAxisColor: '#ff4466',
  horizontalAxisColor: '#4466ff',
  axisLineWidth: 2.0,
  minorGridSize: [1.0, 1.0],
  majorGridDivisions: [5, 5],
  fadeStart: 0.8,
  minGridPixel: 2.0
});
scene.add(infiniteGrid);

animate();

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

// debug panel
const gui = new GUI({ title: 'InfiniteGrid' });

// 颜色
const colorsFolder = gui.addFolder('Colors');
colorsFolder.addColor(infiniteGrid, 'minorLineColor').name('minor line');
colorsFolder.addColor(infiniteGrid, 'majorLineColor').name('major line');
colorsFolder.addColor(infiniteGrid, 'minorLineBackColor').name('minor line (back)');
colorsFolder.addColor(infiniteGrid, 'majorLineBackColor').name('major line (back)');
colorsFolder.addColor(infiniteGrid, 'horizontalAxisColor').name('horizontal axis');
colorsFolder.addColor(infiniteGrid, 'verticalAxisColor').name('vertical axis');

// lineWidth
const widthFolder = gui.addFolder('Line Width');
widthFolder.add(infiniteGrid, 'minorLineWidth', 0.5, 10, 0.5).name('minor');
widthFolder.add(infiniteGrid, 'majorLineWidth', 0.5, 10, 0.5).name('major');
widthFolder.add(infiniteGrid, 'axisLineWidth', 0.5, 10, 0.5).name('axis');

// grid size
const gridFolder = gui.addFolder('Grid');
const gridParams = {
  minorGridSizeX: infiniteGrid.minorGridSize[0],
  minorGridSizeZ: infiniteGrid.minorGridSize[1],
  majorGridDivisionsX: infiniteGrid.majorGridDivisions[0],
  majorGridDivisionsZ: infiniteGrid.majorGridDivisions[1]
};
gridFolder
  .add(gridParams, 'minorGridSizeX', 0.1, 10, 0.1)
  .name('minor size X')
  .onChange((v) => (infiniteGrid.minorGridSize = [v, gridParams.minorGridSizeZ]));
gridFolder
  .add(gridParams, 'minorGridSizeZ', 0.1, 10, 0.1)
  .name('minor size Z')
  .onChange((v) => (infiniteGrid.minorGridSize = [gridParams.minorGridSizeX, v]));
gridFolder
  .add(gridParams, 'majorGridDivisionsX', 1, 20, 1)
  .name('major divisions X')
  .onChange((v) => (infiniteGrid.majorGridDivisions = [v, gridParams.majorGridDivisionsZ]));
gridFolder
  .add(gridParams, 'majorGridDivisionsZ', 1, 20, 1)
  .name('major divisions Z')
  .onChange((v) => (infiniteGrid.majorGridDivisions = [gridParams.majorGridDivisionsX, v]));

// fade
const fadeFolder = gui.addFolder('Fade');
fadeFolder.add(infiniteGrid, 'fadeStart', 0, 1, 0.01).name('fade start');
fadeFolder.add(infiniteGrid, 'minGridPixel', 0.5, 10, 0.5).name('min grid pixel');
