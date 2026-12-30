import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TransformControls } from 'three/addons/controls/TransformControls.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';

const $ = selector => document.querySelector(selector);
const viewport = $('#viewport');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#dce5ef');
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 1000);
camera.position.set(9, 8, 11);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
viewport.appendChild(renderer.domElement);
const orbit = new OrbitControls(camera, renderer.domElement);
orbit.enableDamping = true;
orbit.target.set(0, 1, 0);
orbit.minDistance = 2; orbit.maxDistance = 100;
orbit.update();
scene.add(new THREE.HemisphereLight(0xffffff, 0x8d9caf, 2.1));
const light = new THREE.DirectionalLight(0xffffff, 2.5); light.position.set(5, 10, 7); scene.add(light);
const grid = new THREE.GridHelper(60, 60, 0xa9b9ca, 0xc5d1de); grid.material.transparent = true; grid.material.opacity = 0.65; scene.add(grid);
const objects = new THREE.Group(); objects.name = 'Ruhendar scene'; scene.add(objects);
const transform = new TransformControls(camera, renderer.domElement);
transform.setSize(0.85);
scene.add(transform.getHelper());
transform.addEventListener('dragging-changed', event => { orbit.enabled = !event.value; });
transform.addEventListener('objectChange', () => updateProperties());
let selected = null, serial = 0, statusTimer;
const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
function notify(message) { const el = $('#status'); el.textContent = message; el.classList.add('show'); clearTimeout(statusTimer); statusTimer = setTimeout(() => el.classList.remove('show'), 2200); }
function resize() { const w = viewport.clientWidth, h = viewport.clientHeight; if (!w || !h) return; camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h, false); }
new ResizeObserver(resize).observe(viewport); resize();
function animate() { requestAnimationFrame(animate); orbit.update(); renderer.render(scene, camera); } animate();
function select(object) { selected = object; if (object) transform.attach(object); else transform.detach(); renderList(); updateProperties(); }
function renderList() {
  const list = $('#object-list'); list.replaceChildren(); $('#object-count').textContent = objects.children.length;
  if (!objects.children.length) { const empty = document.createElement('div'); empty.className = 'list-empty'; empty.textContent = 'Add a shape to get started.'; list.append(empty); return; }
  objects.children.forEach(object => { const button = document.createElement('button'); button.className = 'object-item' + (object === selected ? ' selected' : ''); const swatch = document.createElement('span'); swatch.className = 'swatch'; swatch.style.backgroundColor = `#${object.material.color.getHexString()}`; const name = document.createElement('span'); name.className = 'item-name'; name.textContent = object.name; button.append(swatch, name); button.addEventListener('click', () => select(object)); list.append(button); });
}
function updateProperties() {
  $('#empty-selection').hidden = !!selected; $('#properties').hidden = !selected;
  if (!selected) return;
  if (document.activeElement !== $('#object-name')) $('#object-name').value = selected.name;
  const color = `#${selected.material.color.getHexString()}`; $('#object-color').value = color; $('#color-value').textContent = color.toUpperCase();
  document.querySelectorAll('[data-vector]').forEach(group => { const key = group.dataset.vector; group.querySelectorAll('input').forEach(input => { if (document.activeElement === input) return; let value = selected[key][input.dataset.axis]; if (key === 'rotation') value = THREE.MathUtils.radToDeg(value); input.value = Number(value.toFixed(2)); }); });
}
function addShape(type) {
  const geometry = { box: () => new THREE.BoxGeometry(2, 2, 2), sphere: () => new THREE.SphereGeometry(1, 32, 20), cylinder: () => new THREE.CylinderGeometry(1, 1, 2, 32), cone: () => new THREE.ConeGeometry(1, 2, 32) }[type]();
  const object = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: '#91a9df', roughness: 0.7 }));
  object.name = `${{box:'Block',sphere:'Sphere',cylinder:'Cylinder',cone:'Cone'}[type]} ${++serial}`;
  object.position.set(orbit.target.x, 1, orbit.target.z); objects.add(object); select(object); notify(`${object.name} added`);
}
document.querySelectorAll('[data-shape]').forEach(button => button.addEventListener('click', () => addShape(button.dataset.shape)));
document.querySelectorAll('[data-mode]').forEach(button => button.addEventListener('click', () => { transform.setMode(button.dataset.mode); document.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('active', b === button)); }));
$('#object-name').addEventListener('input', event => { if (!selected) return; selected.name = event.target.value; renderList(); });
$('#object-name').addEventListener('change', event => { if (selected && !event.target.value.trim()) { selected.name = 'Object'; updateProperties(); renderList(); } });
$('#object-color').addEventListener('input', event => { if (selected) { selected.material.color.set(event.target.value); updateProperties(); renderList(); } });
document.querySelectorAll('[data-vector] input').forEach(input => input.addEventListener('change', () => { if (!selected) return; const key = input.closest('[data-vector]').dataset.vector; let value = Number(input.value); if (!Number.isFinite(value) || input.value.trim() === '') { input.blur(); updateProperties(); return; } if (key === 'scale') value = Math.max(0.01, value); if (key === 'rotation') value = THREE.MathUtils.degToRad(value); selected[key][input.dataset.axis] = value; input.blur(); updateProperties(); }));
function removeSelected() { if (!selected) return; const object = selected; select(null); objects.remove(object); object.geometry.dispose(); object.material.dispose(); renderList(); notify('Object deleted'); }
$('#delete').addEventListener('click', removeSelected);
$('#frame').addEventListener('click', () => { if (!selected) { notify('Select an object first'); return; } const box = new THREE.Box3().setFromObject(selected); const center = box.getCenter(new THREE.Vector3()); const size = box.getSize(new THREE.Vector3()).length(); const direction = camera.position.clone().sub(orbit.target).normalize(); orbit.target.copy(center); camera.position.copy(center).addScaledVector(direction, Math.max(size * 1.8, 3)); orbit.update(); });
let down = null;
renderer.domElement.addEventListener('pointerdown', event => { down = { x: event.clientX, y: event.clientY, id: event.pointerId }; });
renderer.domElement.addEventListener('pointerup', event => { if (!down || down.id !== event.pointerId) return; const distance = Math.hypot(event.clientX - down.x, event.clientY - down.y); down = null; if (distance > 5 || transform.dragging || transform.axis !== null) return; const rect = renderer.domElement.getBoundingClientRect(); pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1); raycaster.setFromCamera(pointer, camera); const hits = raycaster.intersectObjects(objects.children, false); select(hits[0]?.object || null); });
window.addEventListener('keydown', event => { if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return; if (event.key === 'Delete' || event.key === 'Backspace') { event.preventDefault(); removeSelected(); } const mode = {w:'translate',e:'rotate',r:'scale'}[event.key.toLowerCase()]; if (mode) document.querySelector(`[data-mode="${mode}"]`).click(); });
$('#export').addEventListener('click', () => { if (!objects.children.length) { notify('Add a shape before exporting'); return; } new GLTFExporter().parse(objects, result => { const blob = new Blob([result], { type: 'model/gltf-binary' }); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = 'ruhendar-scene.glb'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 10000); notify('GLB exported'); }, error => { console.error(error); notify('Export failed. Please try again.'); }, { binary: true, onlyVisible: true }); });
addShape('box');
