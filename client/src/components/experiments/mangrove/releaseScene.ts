import * as T from "three";

export function release(root: T.Object3D) {
  const materials = new Set<T.Material>();
  root.traverse(object => {
    if (!(object instanceof T.Mesh)) return;
    if (object instanceof T.InstancedMesh) object.dispose();
    object.geometry.dispose();
    for (const material of Array.isArray(object.material)
      ? object.material
      : [object.material])
      materials.add(material);
  });
  for (const material of Array.from(materials)) {
    const maps = new Set(
      Object.values(material).filter(
        value => value instanceof T.Texture
      ) as T.Texture[]
    );
    maps.forEach(map => map.dispose());
    material.dispose();
  }
}
