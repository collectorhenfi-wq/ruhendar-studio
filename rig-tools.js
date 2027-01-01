import { z } from 'zod'

const id = z.string().min(1).max(80)
const triple = z.array(z.number().min(-10000).max(10000)).length(3)
export const rigFields = {
  rigId: id.optional(),
  parentId: id.optional(),
  pivot: triple.optional(), // scene coordinates at bind time
  bind: z.object({ p: triple, r: triple, s: triple }).optional(),
  bone: z.boolean().optional(),
}

// Missing references are roots, including after deleting a parent.
export function validRig(scene) {
  const nodes = new Map()
  for (const o of scene) {
    if (!o.rigId) continue
    if (nodes.has(o.rigId)) return false
    nodes.set(o.rigId, o)
  }
  const done = new Set()
  for (const start of nodes.values()) {
    const path = new Set()
    for (let o = start; o && !done.has(o); o = nodes.get(o.parentId)) {
      if (path.has(o)) return false
      path.add(o)
    }
    for (const o of path) done.add(o)
  }
  return true
}

function bind(o) {
  o.rigId ??= crypto.randomUUID()
  o.bind ??= { p: [...o.p], r: [...o.r], s: [...o.s] }
}

export function registerRig({ tool, scene, idx, selection, vec }) {
  // Stage only the objects being edited. No partial links on cycle/lock errors.
  function edit(indices, update) {
    const next = scene.slice()
    for (const i of new Set(indices)) {
      if (!scene[i] || scene[i].locked) return { error: `Periksa indeks atau buka kunci objek ${i}.` }
      next[i] = { ...scene[i] }
    }
    const result = update(next)
    if (!validRig(next)) return { error: 'ID rig ganda atau siklus. Jangan jadikan turunan sebagai induk.' }
    for (const i of indices) scene[i] = next[i]
    return result
  }

  tool('group_objects', 'Jadikan objek parent sebagai pengendali grup persisten. indices berisi anak langsung, tanpa parent. Pivot opsional dalam koordinat scene saat bind. Susun hierarki sebelum mengubah pose.', {
    parent: idx, ...selection, pivot: vec.optional(),
  }, ({ parent, indices, pivot }) => edit([parent, ...indices], nodes => {
    const root = nodes[parent]
    bind(root)
    if (pivot) root.pivot = pivot
    for (const i of indices) {
      nodes[i].rigId ??= crypto.randomUUID()
      nodes[i].parentId = root.rigId
    }
    return { parent, parentId: root.rigId, indices }
  }))

  tool('ungroup_objects', 'Lepas indices dari induk tanpa menghapus turunan. Transform kembali ke ruang scene asli, bukan pose animasi.', selection,
    ({ indices }) => edit(indices, nodes => {
      for (const i of indices) delete nodes[i].parentId
      return { detached: indices }
    }))

  tool('set_pivot', 'Atur pusat rotasi/skala objek dan turunannya. pivot = [x,y,z] dalam scene saat bind; null untuk pusat objek.', {
    index: idx, pivot: vec.nullable(),
  }, ({ index, pivot }) => edit([index], nodes => {
    bind(nodes[index])
    if (pivot) nodes[index].pivot = pivot
    else delete nodes[index].pivot
    return { index, pivot: pivot ?? nodes[index].bind.p }
  }))

  tool('rig_bones', 'Buat rantai tulang kaku dari objek terurut pangkal ke ujung, satu pivot scene per sendi. Induk pangkal tetap. Skala tulang tidak diwariskan. Gunakan set_rotation atau set_keyframe pada sendi.', {
    ...selection, pivots: z.array(vec).min(1).max(100),
  }, ({ indices, pivots }) => {
    if (indices.length !== pivots.length) return { error: 'Jumlah pivot harus sama dengan jumlah tulang.' }
    return edit(indices, nodes => {
      const bones = indices.map((index, j) => {
        const o = nodes[index]
        bind(o)
        o.bone = true
        o.pivot = pivots[j]
        if (j) o.parentId = nodes[indices[j - 1]].rigId
        return { index, rigId: o.rigId, parentId: o.parentId ?? null }
      })
      return { bones }
    })
  })

  tool('animate_group', 'Animasikan satu induk grup atau tulang beserta semua turunannya. Animasi anak tetap lokal. Untuk keyframe gunakan set_keyframe di induk.', {
    index: idx, type: z.enum(['none','spin','float','bounce','pulse','sway','orbit']),
    axis: z.enum(['x','y','z']).default('y'), speed: z.number().min(0).max(20).default(1),
    amp: z.number().min(0).max(20).default(0.5),
  }, ({ index, ...preset }) => edit([index], nodes => {
    const o = nodes[index]
    bind(o)
    o.anim = { keys: [], easing: 'sine', ...o.anim, ...preset }
    return { index, rigId: o.rigId, anim: o.anim }
  }))

  tool('list_rig', 'Lihat indeks, ID stabil, induk, pivot dan tulang dalam hierarki rig.', {}, () => ({
    nodes: scene.flatMap((o, index) => o.rigId || o.parentId ? [{
      index, name: o.name, rigId: o.rigId, parentId: o.parentId ?? null,
      pivot: o.pivot ?? o.bind?.p ?? o.p, bone: !!o.bone,
    }] : []),
  }), true)
}
