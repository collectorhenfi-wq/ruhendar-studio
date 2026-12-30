import bpy,json,sys
bpy.ops.wm.read_factory_settings(use_empty=True)
for obj in json.load(sys.stdin):
    me=bpy.data.meshes.new(obj['name'])
    idx=obj['idx']
    me.from_pydata([(x,-z,y) for x,y,z in obj['pts']],[],list(zip(idx[::3],idx[1::3],idx[2::3])))
    me.update()
    ob=bpy.data.objects.new(obj['name'],me)
    bpy.context.collection.objects.link(ob)
    mat=bpy.data.materials.new(obj['name'])
    mat.diffuse_color=(*obj['rgb'],1)
    mat.metallic=obj['metal'];mat.roughness=obj['rough']
    me.materials.append(mat)
    ob.select_set(True)
    bpy.context.view_layer.objects.active=ob
    bpy.ops.object.origin_set(type='ORIGIN_GEOMETRY')
    ob.select_set(False)
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[-1])
