//! Loading screen and main menu.
use crate::theme::*;
use egui::*;
use egui_phosphor::regular as ph;

/// The logo as a soft cloth: strands stream in from the tail and keep drifting, the head holds still.
pub fn logo(p: &Painter, tex: TextureId, r: Rect, reveal: f32, time: f32, tint: Color32) {
    const N: usize = 26;
    let mut m = Mesh::with_texture(tex);
    for y in 0..=N {
        for x in 0..=N {
            let (u, v) = (x as f32 / N as f32, y as f32 / N as f32);
            let along = u * 0.72 + (1.0 - v) * 0.28;
            let k = ease(((reveal * 1.45 - along) / 0.45).clamp(0.0, 1.0));
            let loose = (1.0 - along).powi(2);
            let s = r.width();
            let wave = (time * 1.9 + u * 5.0 + v * 3.0).sin() * 0.016 * loose * s;
            let off = vec2(-(1.0 - k) * s * 0.38, (1.0 - k) * s * 0.16 + (1.0 - k) * (time * 4.0 + v * 9.0).sin() * s * 0.05);
            m.colored_vertex_tex(r.min + vec2(u, v) * r.size() + off + vec2(wave * 0.4, wave), pos2(u, v), fade(tint, k));
        }
    }
    let w = N as u32 + 1;
    for y in 0..N as u32 {
        for x in 0..N as u32 {
            let i = y * w + x;
            m.add_triangle(i, i + 1, i + w);
            m.add_triangle(i + 1, i + w + 1, i + w);
        }
    }
    p.add(m);
}
trait V { fn colored_vertex_tex(&mut self, p: Pos2, uv: Pos2, c: Color32); }
impl V for Mesh { fn colored_vertex_tex(&mut self, pos: Pos2, uv: Pos2, color: Color32) { self.vertices.push(epaint::Vertex { pos, uv, color }); } }

/// The Forma Studio picture behind the loading screen and menu. Returns where it was drawn.
fn backdrop(ui: &Ui, tint: Color32) -> Rect {
    let id = Id::new("backdrop");
    let tex = ui.ctx().data(|d| d.get_temp::<TextureHandle>(id)).unwrap_or_else(|| {
        let im = image::load_from_memory(include_bytes!("../assets/bg.jpg")).unwrap().to_rgba8();
        let t = ui.ctx().load_texture("backdrop", ColorImage::from_rgba_unmultiplied([im.width() as usize, im.height() as usize], &im), TextureOptions::LINEAR);
        ui.ctx().data_mut(|d| d.insert_temp(id, t.clone()));
        t
    });
    let r = ui.max_rect();
    let aspect = tex.size_vec2().x / tex.size_vec2().y;
    // Fill the screen, but never so far that a tall phone cuts off the name.
    let w = r.width().max(r.height() * aspect).min(r.width() / 0.74);
    let h = w / aspect;
    let x = (r.center().x - w * 0.536).clamp(r.right() - w, r.left());
    let y = r.top() - (h - r.height()).max(0.0) * 0.5;
    let to = Rect::from_min_size(pos2(x, y), vec2(w, h));
    ui.painter().image(tex.id(), to, Rect::from_min_max(Pos2::ZERO, pos2(1.0, 1.0)), tint);
    to
}
/// Soft round light.
fn glow(p: &Painter, c: Pos2, r: f32, col: Color32) {
    let mut m = Mesh::default();
    m.colored_vertex(c, col);
    const N: u32 = 28;
    // Two rings give a rounder falloff than one straight ramp.
    for (k, a) in [(0.45, 0.32), (1.0, 0.0)] { for i in 0..N { m.colored_vertex(c + Vec2::angled(i as f32 / N as f32 * std::f32::consts::TAU) * r * k, fade(col, a)); } }
    for i in 0..N { let j = (i + 1) % N; m.add_triangle(0, 1 + i, 1 + j); m.add_triangle(1 + i, 1 + N + i, 1 + j); m.add_triangle(1 + j, 1 + N + i, 1 + N + j); }
    p.add(m);
}

pub const LOAD_TIME: f32 = 2.3;
/// `done` is real progress, 0..1. Returns true once finished.
pub fn loading(ui: &mut Ui, tex: TextureId, t: f32, done: f32) -> bool {
    let r = ui.max_rect();
    let p = ui.painter();
    p.rect_filled(r, 0.0, BG);
    let k = ease((t / LOAD_TIME).min(1.0)) * done;
    let a = ease(t / 0.35) * (1.0 - ease((t - LOAD_TIME - 0.15) / 0.4));
    let c = r.center();
    let w = (r.width() * 0.5).min(460.0);
    let side = (r.height() * 0.30).min(150.0);
    logo(p, tex, Rect::from_center_size(pos2(c.x, c.y - side * 0.55), Vec2::splat(side)), 1.0, 0.0, fade(Color32::WHITE, a));
    p.text(pos2(c.x, c.y + side * 0.1), Align2::CENTER_CENTER, "RUFORMA STUDIO", wide(22.0), fade(Color32::WHITE, a));
    // One wide outlined bar that fills from the left.
    let bar = Rect::from_center_size(pos2(c.x, (c.y + side * 0.65).min(r.bottom() - 24.0)), vec2(w, 18.0));
    p.rect_stroke(bar, 0.0, Stroke::new(2.0, fade(Color32::WHITE, a)), StrokeKind::Inside);
    let inner = bar.shrink(4.0);
    p.rect_filled(Rect::from_min_size(inner.min, vec2(inner.width() * k, inner.height())), 0.0, fade(Color32::WHITE, a));
    ui.ctx().request_repaint();
    t > LOAD_TIME + 0.55 && done >= 1.0
}

#[derive(Clone, PartialEq, Debug)]
pub enum MenuAct { New(Start), Open, Import, Recent(String), Link, About, Update, Quit }
#[derive(Clone, Copy, PartialEq, Debug)]
#[allow(dead_code)]
pub enum Start { Cube, Empty, Sculpt, Vfx, Dummy }

pub fn menu(ui: &mut Ui, tex: TextureId, t: f32, recent: &[String]) -> Option<MenuAct> {
    let r = ui.max_rect();
    let p = ui.painter().clone();
    p.rect_filled(r, 0.0, BG);
    backdrop(ui, fade(Color32::from_gray(50), ease(t / 1.4)));
    let narrow = r.width() < 520.0;
    let low = r.height() < 480.0;
    let mut out = None;
    let enter = |i: f32| ease((t - i * 0.05) / 0.45);
    let button = |ui: &mut Ui, rc: Rect, id: &str| {
        let q = ui.interact(rc, ui.id().with(id), Sense::click());
        if q.hovered() { ui.ctx().set_cursor_icon(CursorIcon::PointingHand); }
        q
    };
    // Down the side on a wide screen, along the bottom on a narrow one.
    let bar = if narrow { Rect::from_min_max(pos2(r.left(), r.bottom() - 62.0), r.max) } else { Rect::from_min_size(r.min, vec2(if low { 142.0 } else { 205.0 }, r.height())) };
    p.rect_filled(bar, 0.0, Color32::from_rgb(12, 12, 14));
    if !narrow {
        logo(&p, tex, Rect::from_min_size(bar.min + vec2(10.0, 8.0), Vec2::splat(44.0)), 1.0, 0.0, Color32::WHITE);
        p.text(bar.min + vec2(60.0, 30.0), Align2::LEFT_CENTER, "RuHendar Studio", bold(if low { 10.0 } else { 15.0 }), TEXT);
    }
    let rows = [(ph::SQUARES_FOUR, "Designs", None), (ph::FOLDER_OPEN, "Open", Some(MenuAct::Open)), (ph::DOWNLOAD_SIMPLE, "Import", Some(MenuAct::Import)), (ph::PLUGS_CONNECTED, "AI", Some(MenuAct::Link)), (ph::INFO, "Terms", Some(MenuAct::About)), (ph::ARROWS_CLOCKWISE, "Update", Some(MenuAct::Update)), (ph::POWER, "Quit", Some(MenuAct::Quit))];
    let n = if crate::files::MOBILE { 6 } else { 7 };
    for (i, (g, s, a)) in rows.into_iter().take(n).enumerate() {
        let here = a.is_none();
        let rc = if narrow { Rect::from_min_size(pos2(bar.left() + i as f32 * bar.width() / n as f32, bar.top()), vec2(bar.width() / n as f32, bar.height())) } else { Rect::from_min_size(bar.min + vec2(8.0, 58.0 + i as f32 * if low { 30.0 } else { 44.0 }), vec2(bar.width() - 16.0, if low { 29.0 } else { 40.0 })) };
        let q = button(ui, rc, s);
        q.widget_info(|| WidgetInfo::labeled(WidgetType::Button, true, s));
        if here || q.hovered() { p.rect_filled(rc.shrink(2.0), 8.0, HOVER); }
        let c = if q.hovered() { Color32::WHITE } else { [Color32::from_rgb(100,180,255), Color32::from_rgb(245,185,65), Color32::from_rgb(90,220,155), Color32::from_rgb(190,135,255), Color32::from_rgb(120,190,240), Color32::from_rgb(100,220,210), Color32::from_rgb(240,110,110)][i] };
        if narrow {
            glyph(&p, rc.center() - vec2(0.0, 9.0), g, 21.0, c);
            p.text(rc.center() + vec2(0.0, 15.0), Align2::CENTER_CENTER, s, font(11.5), c);
        } else {
            glyph(&p, rc.left_center() + vec2(18.0, 0.0), g, 19.0, c);
            p.text(rc.left_center() + vec2(40.0, 0.0), Align2::LEFT_CENTER, s, font(14.5), c);
        }
        if q.clicked() { out = a; }
    }

    let x = if narrow { r.left() + 18.0 } else { bar.right() + 28.0 };
    let room = (r.right() - x - 18.0).min(900.0);
    let mut y = r.top() + if low { 30.0 } else { 46.0 };
    p.text(pos2(x, y), Align2::LEFT_CENTER, "Project hub", wide(if low { 20.0 } else { 30.0 }), fade(Color32::WHITE, enter(1.0)));
    y += if low { 28.0 } else { 40.0 };
    let cw = ((room - 14.0) / 2.0).min(320.0);
    let ch = if low { (r.height() - if narrow { 150.0 } else { 95.0 }).clamp(64.0, 135.0) } else { 200.0 };
    for (i, (st, name, about)) in [(Start::Empty, "Empty scene", "Build from scratch"), (Start::Dummy, "Dummy scene", "Start with a character")].into_iter().enumerate() {
        let e = enter(2.0 + i as f32);
        let b = Rect::from_min_size(pos2(x + i as f32 * (cw + 14.0), y), vec2(cw, ch));
        let q = button(ui, b, name);
        q.widget_info(|| WidgetInfo::labeled(WidgetType::Button, true, name));
        p.rect_filled(b, 10.0, fade(Color32::from_rgb(19, 24, 32), e));
        p.rect_stroke(b, 10.0, Stroke::new(1.0, fade(if q.hovered() { Color32::WHITE } else { LINE }, e)), StrokeKind::Inside);
        art(&p, st, b.center() - vec2(0.0, 15.0), if low { 20.0 } else { 40.0 }, t * 0.35, e, 0.0);
        p.text(b.left_bottom() + vec2(12.0, -34.0), Align2::LEFT_CENTER, name, bold(if narrow { 12.5 } else { 15.0 }), fade(TEXT, e));
        p.with_clip_rect(b).text(b.left_bottom() + vec2(12.0, -15.0), Align2::LEFT_CENTER, about, font(if narrow { 10.0 } else { 12.0 }), fade(DIM, e));
        if q.clicked() { out = Some(MenuAct::New(st)); }
    }
    y += ch + 24.0;
    if !recent.is_empty() && y + 50.0 < r.bottom() - if narrow { 62.0 } else { 0.0 } {
        p.text(pos2(x, y), Align2::LEFT_CENTER, "Recent", bold(14.0), TEXT);
        y += 16.0;
        for (i, f) in recent.iter().take(5).enumerate() {
            let rc = Rect::from_min_size(pos2(x, y), vec2(room.min(574.0), 32.0));
            if rc.bottom() > r.bottom() - if narrow { 66.0 } else { 8.0 } { break; }
            let q = button(ui, rc, f);
            if q.hovered() { p.rect_filled(rc, 8.0, HOVER); }
            let name = std::path::Path::new(f).file_stem().and_then(|s| s.to_str()).unwrap_or(f);
            p.with_clip_rect(rc).text(rc.left_center() + vec2(8.0, 0.0), Align2::LEFT_CENTER, name, font(14.0), fade(TEXT, enter(4.0 + i as f32)));
            if q.clicked() { out = Some(MenuAct::Recent(f.clone())); }
            y += 34.0;
        }
    }
    ui.ctx().request_repaint();
    out
}

/// Small lit solids for the cards.
fn art(p: &Painter, s: Start, c: Pos2, k: f32, t: f32, a: f32, hot: f32) {
    use crate::prims::*;
    let show = |pr: Prim, o: PrimOpts, c: Pos2, k: f32, t: f32, base: [f32; 3], wire: f32| {
        let m = build(pr, &o);
        let (sn, cs) = t.sin_cos();
        let turn = |v: glam::Vec3| glam::Vec3::new(v.x * cs - v.y * sn, v.x * sn + v.y * cs, v.z);
        let q: Vec<glam::Vec3> = m.pos.iter().map(|v| turn(*v)).collect();
        // Seen from the front and a little above.
        let flat = |v: glam::Vec3| c + vec2(v.x, -v.z * 0.93 - v.y * 0.37) * k;
        let (eye, sun) = (glam::Vec3::new(0.0, -0.93, 0.37), glam::Vec3::new(-0.55, -0.6, 0.75).normalize());
        let mut mesh = Mesh::default();
        let mut lines = vec![];
        for f in &m.faces {
            let l: Vec<glam::Vec3> = f.v.iter().map(|v| q[*v as usize]).collect();
            if l.len() < 3 { continue; }
            let n = (0..l.len()).map(|i| l[i].cross(l[(i + 1) % l.len()])).sum::<glam::Vec3>().normalize_or_zero();
            let rim = n.dot(eye);
            if rim <= 0.0 { continue; }
            let lit = 0.16 + 0.84 * n.dot(sun).max(0.0);
            // Warm light wraps the edges when the card is live.
            let edge = (1.0 - rim).powi(3) * (0.18 + hot * 0.9);
            let ch = |i: usize, h: f32| ((base[i] * lit + h * edge).min(1.0) * 255.0) as u8;
            let col = fade(Color32::from_rgb(ch(0, 1.0), ch(1, 0.55), ch(2, 0.25)), a);
            let b = mesh.vertices.len() as u32;
            for v in &l { mesh.colored_vertex(flat(*v), col); }
            for i in 2..l.len() as u32 { mesh.add_triangle(b, b + i - 1, b + i); }
            for i in 0..l.len() { lines.push([flat(l[i]), flat(l[(i + 1) % l.len()])]); }
        }
        p.add(mesh);
        for l in lines { p.line_segment(l, Stroke::new(1.0, fade(mix(Color32::WHITE, HOT, hot * 0.5), a * wire))); }
    };
    let d = |p: Prim| p.defaults();
    match s {
        // A little standing figure.
        Start::Dummy => {
            let col = fade(Color32::from_rgb(238, 190, 40), a);
            let at = |x: f32, y: f32| c + vec2(x, y) * k;
            p.circle_filled(at(0.0, -0.95), k * 0.26, col);
            for (from, to, w) in [((0.0, -0.55), (0.0, 0.15), 0.46), ((-0.3, -0.5), (-0.62, 0.2), 0.16), ((0.3, -0.5), (0.62, 0.2), 0.16), ((-0.14, 0.2), (-0.26, 1.05), 0.2), ((0.14, 0.2), (0.26, 1.05), 0.2)] {
                p.line_segment([at(from.0, from.1), at(to.0, to.1)], Stroke::new(w * k, col));
            }
        }
        Start::Cube => show(Prim::Cube, d(Prim::Cube), c, k * 0.86, t + 0.5, [0.80; 3], 0.55),
        Start::Sculpt => show(Prim::IcoSphere, PrimOpts { seg: 4, ..d(Prim::IcoSphere) }, c, k * 1.12, t, [0.80, 0.62, 0.54], 0.045),
        Start::Vfx => {
            // The real thing, drawn small.
            let mut l = vec![];
            crate::vfx::preset("Fire").unwrap().at(t as f64 * 2.9 + 2.0, glam::Vec3::ZERO, glam::Quat::IDENTITY, 1.0, &mut l);
            for q in &l { if q.look != crate::vfx::Look::Smoke { let [r, g, b, o] = q.col; let v = Color32::from_rgba_premultiplied((r * o * 110.0) as u8, (g * o * 110.0) as u8, (b * o * 110.0) as u8, 0); glow(p, c + vec2(q.pos.x, 0.75 - q.pos.z) * k * 1.05, (q.size * k * 0.85).max(1.5), fade(v, a)); } }
        }
        Start::Empty => { let n = c + vec2(0.0, k * 0.3); for (v, col) in [(glam::Vec3::X, AXIS[0]), (glam::Vec3::Y, AXIS[1]), (glam::Vec3::Z, AXIS[2])] { let (sn, cs) = (t + 0.5).sin_cos(); let v = glam::Vec3::new(v.x * cs - v.y * sn, v.x * sn + v.y * cs, v.z); let e = n + vec2(v.x, -v.z * 0.93 - v.y * 0.37) * k * 1.25; p.line_segment([n, e], Stroke::new(2.0, fade(col, a))); p.circle_filled(e, 4.0, fade(col, a)); } p.circle_filled(n, 3.0, fade(Color32::WHITE, a)); }
    }
}
