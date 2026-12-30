//! The bars across the top of the editor: menus, tabs, then a ribbon of big tools.
use super::*;

enum Item { Cmd(C, &'static str), Tool(Tool, &'static str), Sep }
use Item::{Cmd, Sep, Tool as T};

const TABS: [&str; 7] = ["Home", "Model", "Mesh", "Sculpt", "VFX", "Animate", "View"];

impl App {
    pub(crate) fn ribbon(&mut self, ctx: &Context, act: &mut Option<C>) {
        let flat = |x: i8| egui::Frame::new().fill(BG).inner_margin(Margin::symmetric(x, 0));
        let short = ctx.screen_rect().height() < 480.0;
        let id = Id::new("ribbon tab");
        // Home, Model and View are remembered; the other tabs follow the mode.
        let saved = ctx.data(|d| d.get_temp::<usize>(id)).unwrap_or(0);
        let tab = if self.ed.anim { 5 } else if self.ed.vfx { 4 } else { match self.ed.mode { Mode::Edit => 2, Mode::Sculpt => 3, Mode::Object => if saved == 1 || saved == 6 { saved } else { 0 } } };
        let tab = if saved == 6 { 6 } else { tab };

        TopBottomPanel::top("menus").exact_height(if short { 30.0 } else { 34.0 }).frame(flat(8)).show_separator_line(false).show(ctx, |ui| ui.horizontal_centered(|ui| {
            let (r, s) = ui.allocate_exact_size(vec2(28.0, 28.0), Sense::click());
            screens::logo(ui.painter(), self.logo.id(), r.expand(2.0), 1.0, 0.0, Color32::WHITE);
            if s.on_hover_text("Main menu").clicked() { *act = Some(C::Menu); }
            { let w = &mut ui.visuals_mut().widgets; for w in [&mut w.inactive, &mut w.hovered, &mut w.active, &mut w.open] { w.bg_stroke = Stroke::NONE; } w.inactive.weak_bg_fill = Color32::TRANSPARENT; }
            for m in ["File", "Edit", "Add", "View"] { ui.menu_button(m, |ui| self.menu_items(ui, m, act)); }
            ui.menu_button("Window", |ui| {
                if ui.button("Explorer and Properties").clicked() { *act = Some(C::Panel); ui.close_menu(); }
                if ui.button("UV editor").clicked() { *act = Some(C::UvWin); ui.close_menu(); }
            });
            ui.menu_button("Help", |ui| {
                if ui.button("Keyboard shortcuts").clicked() { *act = Some(C::Keys); ui.close_menu(); }
                if ui.button("Terms and copyright").clicked() { about::open(ui.ctx()); ui.close_menu(); }
            });
            ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                let name = self.ed.path.as_ref().and_then(|p| p.file_stem()).map(|s| s.to_string_lossy().to_string()).unwrap_or("Untitled".into());
                ui.add(Label::new(RichText::new(name).color(DIM)).truncate());
            });
        }));

        TopBottomPanel::top("tabs row").exact_height(if short { 32.0 } else { 38.0 }).frame(flat(8)).show_separator_line(false).show(ctx, |ui| ui.horizontal_centered(|ui| {
            for (g, c, t) in [(ph::ARROW_U_UP_LEFT, C::Undo, "Undo"), (ph::ARROW_U_UP_RIGHT, C::Redo, "Redo")] { if icon(ui, g, false, 30.0, t).clicked() { *act = Some(c); } }
            ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
                if primary(ui, "Export").clicked() { *act = Some(C::Export); }
                for (g, c, t) in [(ph::PLUGS_CONNECTED, C::Link, "Connect an AI"), (ph::SUN_HORIZON, C::Lighting, "Lighting")] { if icon(ui, g, false, 30.0, t).clicked() { *act = Some(c); } }
                ui.with_layout(Layout::left_to_right(Align::Center), |ui| {
                    ScrollArea::horizontal().id_salt("tabs scroll").scroll_bar_visibility(scroll_area::ScrollBarVisibility::AlwaysHidden).show(ui, |ui| ui.horizontal(|ui| {
                        ui.spacing_mut().item_spacing.x = 2.0;
                        for (i, n) in TABS.iter().enumerate() {
                            let (r, s) = ui.allocate_exact_size(vec2(68.0, if short { 30.0 } else { 34.0 }), Sense::click());
                            let on = i == tab;
                            if on { ui.painter().rect_filled(r, 4.0, RAISED); ui.painter().hline(r.x_range(), r.top() + 1.0, Stroke::new(2.0, Color32::WHITE)); }
                            ui.painter().text(r.center(), Align2::CENTER_CENTER, n, font(13.5), if on || s.hovered() { Color32::WHITE } else { DIM });
                            s.widget_info(|| WidgetInfo::selected(WidgetType::RadioButton, true, on, *n));
                            if s.clicked() { self.pick_tab(i); ctx.data_mut(|d| d.insert_temp(id, i)); }
                        }
                    }));
                });
            });
        }));

        let items: Vec<Item> = match tab {
            0 => vec![T(Tool::Select, "Select"), T(Tool::Move, "Move"), T(Tool::Scale, "Scale"), T(Tool::Rotate, "Rotate"), Sep, Cmd(C::Snap, "Snap"), Cmd(C::Grid, "Grid"), Sep, Cmd(C::AddMenu, "Part"), Cmd(C::Dup, "Copy"), Cmd(C::Delete, "Delete"), Sep, Cmd(C::Import, "Import"), Cmd(C::Export, "Export")],
            1 => vec![Cmd(C::Join, "Join"), Cmd(C::SepLoose, "Separate"), Cmd(C::Smooth, "Smooth"), Cmd(C::Flat, "Flat"), Sep, Cmd(C::Union, "Union"), Cmd(C::Sub, "Subtract"), Cmd(C::Inter, "Intersect"), Sep, Cmd(C::ApplyMods, "Apply"), Cmd(C::OriginCenter, "Center")],
            2 => vec![Cmd(C::SV, "Points"), Cmd(C::SE, "Edges"), Cmd(C::SF, "Faces"), Sep, Cmd(C::Extrude, "Extrude"), Cmd(C::Inset, "Inset"), Cmd(C::Bevel, "Bevel"), Cmd(C::Loop, "Loop cut"), Cmd(C::Knife, "Knife"), Cmd(C::Subdivide, "Divide"), Cmd(C::Bridge, "Bridge"), Cmd(C::Fill, "Fill"), Cmd(C::MergeC, "Merge"), Cmd(C::FlipN, "Flip")],
            3 => vec![Cmd(C::Remesh, "Remesh"), Cmd(C::Smooth, "Smooth"), Cmd(C::Flat, "Flat")],
            4 => vec![Cmd(C::AddMenu, "Add"), Cmd(C::FxPlay, "Play"), Cmd(C::Lighting, "Light")],
            5 => vec![Cmd(C::AddKey, "Key"), Cmd(C::Attach, "Attach"), Cmd(C::Detach, "Detach"), Cmd(C::Record, "Record")],
            _ => vec![Cmd(C::Front, "Front"), Cmd(C::Right, "Right"), Cmd(C::Top, "Top"), Cmd(C::FrameSel, "Focus"), Cmd(C::FrameAll, "All"), Sep, Cmd(C::Ortho, "Ortho"), Cmd(C::Xray, "X-ray"), Cmd(C::Wire, "Wires"), Cmd(C::Grid, "Grid"), Sep, Cmd(C::Lighting, "Light"), Cmd(C::Panel, "Panels")],
        };
        let h = if short { 50.0 } else { 62.0 };
        TopBottomPanel::top("ribbon").exact_height(h + 6.0).frame(egui::Frame::new().fill(RAISED).inner_margin(Margin::symmetric(8, 3))).show(ctx, |ui| {
            ScrollArea::horizontal().id_salt("ribbon scroll").scroll_bar_visibility(scroll_area::ScrollBarVisibility::AlwaysHidden).show(ui, |ui| ui.horizontal(|ui| {
                ui.spacing_mut().item_spacing.x = 2.0;
                for item in items {
                    let (glyph_, name, on) = match item {
                        Sep => { ui.add(Separator::default().vertical().spacing(10.0)); continue; }
                        Cmd(c, name) => (cmds::table().iter().find(|x| x.c == c).map_or(ph::DOT_OUTLINE, |x| x.icon), name, !matches!(c, C::Panel) && self.live(c)),
                        T(t, name) => (match t { Tool::Select => ph::CURSOR, Tool::Move => cmd_icon(C::Move), Tool::Scale => cmd_icon(C::Scale), _ => cmd_icon(C::Rotate) }, name, self.ed.tool == t),
                    };
                    let (r, s) = ui.allocate_exact_size(vec2(58.0, h), Sense::click());
                    if on { ui.painter().rect_filled(r, 4.0, Color32::WHITE); } else if s.hovered() { ui.painter().rect_filled(r, 4.0, HOVER); }
                    let col = if on { Color32::BLACK } else if matches!(item, Cmd(C::Delete, _)) { RED } else { TEXT };
                    glyph(ui.painter(), r.center() - vec2(0.0, 8.0), glyph_, 21.0, if on { col } else { match name { "Delete" => RED, "Part" | "Add" => Color32::from_rgb(100,220,150), "Move" | "Scale" | "Rotate" => Color32::from_rgb(100,180,255), "Import" | "Export" => Color32::from_rgb(245,185,65), _ => Color32::from_rgb(185,155,245) } });
                    ui.painter().text(r.center() + vec2(0.0, h * 0.5 - 11.0), Align2::CENTER_CENTER, name, font(11.0), col);
                    s.widget_info(|| WidgetInfo::labeled(WidgetType::Button, true, name));
                    if s.clicked() { match item { Cmd(c, _) => *act = Some(c), T(t, _) => self.ed.tool = t, Sep => {} } }
                }
            }));
        });
    }

    fn pick_tab(&mut self, i: usize) {
        let ed = &mut self.ed;
        match i {
            0 | 1 => { ed.leave_vfx(); ed.leave_anim(); ed.set_mode(Mode::Object); }
            2 => ed.set_mode(Mode::Edit),
            3 => ed.set_mode(Mode::Sculpt),
            4 => ed.enter_vfx(),
            5 => ed.enter_anim(),
            _ => {}
        }
    }
}

fn cmd_icon(c: C) -> &'static str { cmds::table().iter().find(|x| x.c == c).map_or(ph::DOT_OUTLINE, |x| x.icon) }
