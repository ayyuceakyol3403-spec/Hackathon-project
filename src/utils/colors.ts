// NetLogo scale-color brown: maps varnish thickness (0-10) to brown gradient
export function varnishColor(thickness: number): [number, number, number] {
  const t = Math.min(thickness / 10, 1);
  // Dark brown (40,20,0) -> Light brown (180,120,60)
  const r = Math.floor(40 + t * 140);
  const g = Math.floor(20 + t * 100);
  const b = Math.floor(0 + t * 60);
  return [r, g, b];
}
