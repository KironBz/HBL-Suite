export const sections = [
  {id:'universidad', name:'Universidad', detail:'Mapa curricular y vida académica', color:'#76b5ff'},
  {id:'personal', name:'Personal', detail:'Aplicaciones y carpetas', color:'#6fe1ab'},
  {id:'recreacion', name:'Recreación', detail:'Juegos, libros, música y cine', color:'#c39aff'},
  {id:'laboratorio', name:'Laboratorio', detail:'Experimentos y miscelánea', color:'#ffaa60'}
]
function plain(s:string) {
  return s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim()
}
export function search(query:string) {
  return sections.filter(s=>plain(s.name+' '+s.detail).includes(plain(query)))
}
