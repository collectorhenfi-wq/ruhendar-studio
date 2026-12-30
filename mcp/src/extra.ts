// Tool tambahan RuHendar. Semuanya diterjemahkan ke tool "build" / "look_around" yang sudah dipahami aplikasi.
type V = number[];
type Step = Record<string, unknown>;
type Args = Record<string, any>;
const vec = { type: "array", items: { type: "number" }, minItems: 3, maxItems: 3 };
const str = { type: "string" };
const num = { type: "number" };
type Def = { description: string; props: Args; need: string[]; run: (a: Args) => { tool: string; args: Args } };
const defs = new Map<string, Def>();
const def = (name: string, description: string, props: Args, need: string[], run: Def["run"]) => defs.set(name, { description, props, need, run });
const build = (...steps: Step[]) => ({ tool: "build", args: { steps } });
const slug = (s: string) => s.toLowerCase().replace(/ /g, "_");
const pick = (a: Args, keys: string[]) => Object.fromEntries(keys.filter((k) => a[k] !== undefined).map((k) => [k, a[k]]));

for (const shape of ["Cube", "UvSphere", "IcoSphere", "Cylinder", "Cone", "Torus", "Plane", "Circle", "Grid", "Wedge", "CornerWedge", "Pyramid", "Tube", "Capsule", "Stairs", "Arch", "Gear", "Path"])
  def(`add_${shape.toLowerCase()}`, `Add a ${shape}. Z is up.`, { name: str, position: vec, size: vec, rotation: vec, color: str }, [],
    (a) => build({ op: "add", shape, ...pick(a, ["name", "position", "size", "rotation", "color"]) }));

for (const preset of ["Brick", "Stone wall", "Cobblestone", "Concrete", "Asphalt", "Planks", "Wood", "Bark", "Grass", "Dirt", "Sand", "Snow", "Rock", "Marble", "Tiles", "Roof tiles", "Brushed metal", "Rusty metal", "Metal plates", "Fabric", "Leather", "Scales", "Fur", "Water", "Lava", "Camo"])
  def(`paint_${slug(preset)}`, `Paint an object with the ${preset} texture.`, { object: str }, ["object"],
    (a) => build({ op: "texture", object: a.object, preset }));

for (const preset of ["Fire", "Smoke", "Explosion", "Sparks", "Magic", "Portal", "Aura", "Fountain", "Rain", "Snow", "Fireflies", "Confetti"])
  def(`fx_${slug(preset)}`, `Add a ${preset} particle effect.`, { name: str, position: vec, scale: num }, [],
    (a) => build({ op: "effect", preset, ...pick(a, ["name", "position", "scale"]) }));

for (const motion of ["Spin", "Bob", "Sway", "Swing", "Pulse", "Shake", "Bounce", "Wave", "PopIn", "DropIn", "FadeOut"])
  def(`motion_${motion.toLowerCase()}`, `Animate an object with ${motion}.`, { object: str, amount: num, start: num, end: num }, ["object"],
    (a) => build({ op: "motion", motion, ...pick(a, ["object", "amount", "start", "end"]) }));

for (const view of ["corner", "front", "right", "back corner", "back", "left", "top", "low"])
  def(`view_${slug(view)}`, `See the model from the ${view} view.`, {}, [], () => ({ tool: "look_around", args: { views: [view] } }));

for (const [n, hour] of Object.entries({ dawn: 6, morning: 9, noon: 12, afternoon: 15, sunset: 17.6, dusk: 19, night: 22, midnight: 0 }))
  def(`time_${n}`, `Set the scene lighting to ${n}.`, {}, [], () => build({ op: "lighting", time_of_day: hour }));

const edit = (name: string, text: string, key: string, type: object, field = key) =>
  def(name, text, { object: str, [key]: type }, ["object", key], (a) => build({ op: "edit", object: a.object, [field]: a[key] }));
edit("move_object", "Move an object to a position.", "position", vec);
edit("rotate_object", "Set an object's rotation in degrees.", "rotation", vec);
edit("resize_object", "Set an object's full size.", "size", vec);
edit("recolor_object", "Change an object's color (#RRGGBB).", "color", str);
edit("rename_object", "Rename an object.", "new_name", str, "name");
def("duplicate_object", "Copy an object.", { object: str, name: str, position: vec }, ["object"], (a) => build({ op: "duplicate", ...pick(a, ["object", "name", "position"]) }));
def("delete_object", "Delete an object.", { object: str }, ["object"], (a) => build({ op: "delete", object: a.object }));
for (const light of ["Point", "Spot"])
  def(`add_${light.toLowerCase()}_light`, `Add a ${light} light.`, { name: str, position: vec, color: str, brightness: num }, [],
    (a) => build({ op: "light", light, ...pick(a, ["name", "position", "color", "brightness"]) }));

// Bagian prefab: [bentuk, x, y, z, lebar, dalam, tinggi, warna]
type P = [string, number, number, number, number, number, number, string];
const C = "Cube", Y = "Cylinder", S = "UvSphere", K = "Cone", W = "#8b5a2b", G = "#8a8f99", L = "#3f8f4e";
const four = (x: number, y: number, z: number, t: number, h: number, c: string): P[] =>
  [-x, x].flatMap((i) => [-y, y].map((j): P => [C, i, j, z, t, t, h, c]));
const row = (n: number, f: (i: number) => P): P[] => Array.from({ length: n }, (_, i) => f(i));
const PREFABS: Record<string, P[]> = {
  house: [[C, 0, 0, 2, 6, 5, 4, "#e8d5b0"], ["Pyramid", 0, 0, 5.2, 7, 6, 2.4, "#a83c32"], [C, 0, -2.55, 1.2, 1.3, 0.15, 2.4, W]],
  tree: [[Y, 0, 0, 1.5, 0.7, 0.7, 3, W], [S, 0, 0, 3.8, 3.4, 3.4, 3, L]],
  pine_tree: [[Y, 0, 0, 1, 0.6, 0.6, 2, W], [K, 0, 0, 3, 3.6, 3.6, 2.6, "#2f6b3c"], [K, 0, 0, 4.4, 2.6, 2.6, 2.2, "#37804a"]],
  table: [[C, 0, 0, 1.55, 3, 2, 0.2, W], ...four(1.3, 0.8, 0.72, 0.2, 1.45, W)],
  chair: [[C, 0, 0, 1, 1.4, 1.4, 0.2, W], [C, 0, 0.62, 1.9, 1.4, 0.16, 1.6, W], ...four(0.55, 0.55, 0.45, 0.18, 0.9, W)],
  bed: [[C, 0, 0, 0.5, 2.4, 4, 0.6, W], [C, 0, 0, 0.95, 2.3, 3.8, 0.35, "#d9e6ff"], [C, 0, 1.4, 1.22, 1.6, 0.8, 0.25, "#ffffff"], [C, 0, 2, 1.1, 2.4, 0.2, 1.8, W]],
  street_lamp: [[Y, 0, 0, 2.5, 0.25, 0.25, 5, "#444c5c"], [S, 0, 0, 5.3, 0.9, 0.9, 0.9, "#ffe27a"]],
  fence: [...row(6, (i) => [C, i * 1.4 - 3.5, 0, 0.8, 0.25, 0.25, 1.6, W]), [C, 0, 0, 1.1, 7.4, 0.14, 0.24, W], [C, 0, 0, 0.55, 7.4, 0.14, 0.24, W]],
  bridge: [[C, 0, 0, 2, 12, 3, 0.4, W], ...four(5, 1.2, 0.9, 0.5, 1.8, G), [C, 0, -1.4, 2.8, 12, 0.15, 0.15, W], [C, 0, 1.4, 2.8, 12, 0.15, 0.15, W]],
  tower: [[Y, 0, 0, 4, 4, 4, 8, G], [Y, 0, 0, 8.3, 4.8, 4.8, 0.6, "#767b86"], [K, 0, 0, 10, 5, 5, 2.8, "#a83c32"]],
  well: [["Tube", 0, 0, 0.6, 2.4, 2.4, 1.2, G], ...[-1, 1].map((x): P => [C, x, 0, 1.8, 0.2, 0.2, 2.4, W]), ["Pyramid", 0, 0, 3.5, 3, 2.4, 1, "#a83c32"]],
  rock: [["IcoSphere", 0, 0, 0.7, 2.4, 2, 1.5, G], ["IcoSphere", 1.3, -0.4, 0.4, 1.1, 1, 0.8, "#767b86"]],
  snowman: [[S, 0, 0, 1, 2, 2, 2, "#ffffff"], [S, 0, 0, 2.4, 1.4, 1.4, 1.4, "#ffffff"], [S, 0, 0, 3.4, 0.9, 0.9, 0.9, "#ffffff"], [Y, 0, 0, 4.1, 0.7, 0.7, 0.6, "#222222"]],
  mushroom: [[Y, 0, 0, 0.6, 0.6, 0.6, 1.2, "#f3ead7"], [S, 0, 0, 1.4, 2, 2, 1, "#d6402f"]],
  crate: [[C, 0, 0, 1, 2, 2, 2, "#b07a3f"], [C, 0, 0, 1, 2.1, 2.1, 0.25, W]],
  barrel: [[Y, 0, 0, 1, 1.4, 1.4, 2, W], ["Torus", 0, 0, 0.5, 1.5, 1.5, 0.15, "#444c5c"], ["Torus", 0, 0, 1.5, 1.5, 1.5, 0.15, "#444c5c"]],
  stair_flight: row(8, (i) => [C, 0, i, (i + 1) * 0.25, 4, 1, (i + 1) * 0.5, G]),
  brick_wall: row(24, (i) => [C, (i % 6) * 2 - 5 + (Math.floor(i / 6) % 2), 0, Math.floor(i / 6) + 0.5, 1.9, 1, 0.95, "#b5533c"]),
  road: [[C, 0, 0, 0.05, 24, 5, 0.1, "#3a3f4b"], ...row(4, (i) => [C, i * 6 - 9, 0, 0.12, 3, 0.3, 0.05, "#ffffff"])],
  skyscraper: [[C, 0, 0, 8, 5, 5, 16, "#7f95c2"], ...row(6, (i) => [C, 0, -2.55, i * 2.4 + 2, 4, 0.1, 1, "#ffe9a8"])],
  gate: [[C, -3, 0, 2.5, 1, 1, 5, G], [C, 3, 0, 2.5, 1, 1, 5, G], [C, 0, 0, 5.3, 8, 1.2, 0.8, "#767b86"], [S, -3, 0, 6.1, 0.8, 0.8, 0.8, "#ffd23f"], [S, 3, 0, 6.1, 0.8, 0.8, 0.8, "#ffd23f"]],
  crown: [["Tube", 0, 0, 1, 3, 3, 0.8, "#ffc400"], ...row(6, (i) => [K, 1.35 * Math.cos((i * Math.PI) / 3), 1.35 * Math.sin((i * Math.PI) / 3), 2, 0.6, 0.6, 1.2, "#ffc400"])],
};
for (const [kind, parts] of Object.entries(PREFABS))
  def(`prefab_${kind}`, `Build a ready-made ${kind.replace(/_/g, " ")}. Z is up.`, { position: vec, scale: num, name: str }, [], (a) => {
    const [ox, oy, oz] = a.position ?? [0, 0, 0];
    const k: number = a.scale > 0 ? a.scale : 1;
    const id = `${a.name ?? kind}-${Math.random().toString(36).slice(2, 6)}`;
    return build(...parts.map(([shape, x, y, z, w, d, h, color], i) =>
      ({ op: "add", shape, name: `${id} ${i + 1}`, position: [ox + x * k, oy + y * k, oz + z * k] as V, size: [w * k, d * k, h * k] as V, color })));
  });

// Warna siap pakai
const COLORS: Record<string, string> = { red: "#e53935", crimson: "#b0122b", orange: "#fb8c00", gold: "#ffc400", yellow: "#ffe03d", lime: "#a4d80a", green: "#2eaf4a", forest: "#1f6b35", teal: "#0f9d94", cyan: "#22d3ee", sky: "#63b8ff", blue: "#1e6fe8", navy: "#1b2a6b", indigo: "#4b48d6", purple: "#8e44ec", magenta: "#d6249f", pink: "#ff70a6", brown: "#7a4a28", tan: "#d2a679", white: "#ffffff", silver: "#c6ccd4", gray: "#7b828c", charcoal: "#2e3238", black: "#0c0c0e" };
for (const [n, color] of Object.entries(COLORS))
  def(`color_${n}`, `Color an object ${n}.`, { object: str }, ["object"], (a) => build({ op: "edit", object: a.object, color }));

// Animasi keyframe siap pakai. Waktu dalam detik (0..1), dikalikan "duration".
type Key = { time: number; move?: V; turn?: V; scale?: V; ease?: string };
const k = (time: number, rest: Omit<Key, "time"> = {}): Key => ({ time, ...rest });
const path = (...p: V[]): Key[] => p.map((move, i) => k(i / (p.length - 1), { move }));
const turns = (...p: V[]): Key[] => p.map((turn, i) => k(i / (p.length - 1), { turn }));
const sizes = (...p: V[]): Key[] => p.map((scale, i) => k(i / (p.length - 1), { scale }));
const O: V = [0, 0, 0], I: V = [1, 1, 1];
const ANIMS: Record<string, [Key[], boolean]> = {
  jump: [path(O, [0, 0, 3], O), true], hop_forward: [path(O, [0, -1.5, 2], [0, -3, 0]), false],
  float: [path(O, [0, 0, 0.6], O, [0, 0, -0.6], O), true], hover_side: [path(O, [1.5, 0, 0], O, [-1.5, 0, 0], O), true],
  drive_forward: [path(O, [0, -12, 0]), false], drive_back: [path(O, [0, 12, 0]), false],
  slide_left: [path(O, [-8, 0, 0]), false], slide_right: [path(O, [8, 0, 0]), false],
  rise: [path([0, 0, -5], O), false], fall: [path([0, 0, 8], O), false], launch: [path(O, [0, 0, 25]), false],
  patrol: [path(O, [6, 0, 0], [6, 6, 0], [0, 6, 0], O), true], zigzag: [path(O, [2, -2, 0], [-2, -4, 0], [2, -6, 0], [0, -8, 0]), false],
  orbit_small: [path(O, [2, 2, 0], [0, 4, 0], [-2, 2, 0], O), true],
  turn_around: [turns(O, [0, 0, 120], [0, 0, 240], [0, 0, 360]), true], flip: [turns(O, [120, 0, 0], [240, 0, 0], [360, 0, 0]), false],
  roll: [turns(O, [0, 120, 0], [0, 240, 0], [0, 360, 0]), true], nod: [turns(O, [18, 0, 0], O), true],
  shake_head: [turns(O, [0, 0, 25], O, [0, 0, -25], O), true], wobble: [turns(O, [0, 12, 0], O, [0, -12, 0], O), true],
  door_open: [turns(O, [0, 0, 95]), false], door_close: [turns([0, 0, 95], O), false],
  grow: [sizes([0.05, 0.05, 0.05], I), false], shrink: [sizes(I, [0.05, 0.05, 0.05]), false],
  breathe: [sizes(I, [1.06, 1.06, 1.1], I), true], heartbeat: [sizes(I, [1.25, 1.25, 1.25], I, [1.18, 1.18, 1.18], I, I), true],
  squash_stretch: [sizes(I, [1.3, 1.3, 0.65], [0.8, 0.8, 1.35], I), true], stretch_tall: [sizes(I, [0.8, 0.8, 1.7], I), false],
};
for (const [n, [keys, looped]] of Object.entries(ANIMS))
  def(`anim_${n}`, `Give an object a "${n.replace(/_/g, " ")}" keyframe animation, replacing any it had.`, { object: str, duration: num }, ["object"], (a) => {
    const d: number = a.duration > 0 ? Math.min(a.duration, 120) : 2;
    return build({ op: "animate", object: a.object, looped, keys: keys.map((x) => ({ ...x, time: x.time * d })) });
  });

export const EXTRA = [...defs].map(([name, d]) => ({
  name,
  title: name.replace(/_/g, " "),
  description: d.description,
  inputSchema: { type: "object", properties: d.props, required: d.need, additionalProperties: false },
  annotations: { readOnlyHint: name.startsWith("view_"), destructiveHint: name === "delete_object", openWorldHint: false },
}));

export function expand(name: string, args: Args) {
  const d = defs.get(name);
  if (!d) return null;
  for (const k of d.need) if (args[k] === undefined) throw new Error(`Missing argument: ${k}`);
  return d.run(args);
}
