import './styles/base.css'
import {Landmark, Layers, Gamepad2, FlaskConical, ArrowUpRight, createElement} from 'lucide'
import {sections, search} from './core/sections'

const icons = [Landmark, Layers, Gamepad2, FlaskConical]
const grid = document.querySelector('#grid')!
const status = document.querySelector('[role=status]')!
const title = document.querySelector('h1')!
const input = document.querySelector('input')!
function draw() {
  const matches = search(input.value)
  grid.replaceChildren()
  for (const s of matches) {
    const link = document.createElement('a')
    link.href='#'+s.id
    link.style.setProperty('--tone',s.color)
    const text = document.createElement('b')
    text.textContent=s.name
    text.append(createElement(ArrowUpRight))
    link.append(createElement(icons[sections.indexOf(s)]),text)
    grid.append(link)
  }
  status.textContent=matches.length ? 'Vista inicial · El catálogo aún está vacío.' : 'Sin coincidencias. Prueba otra palabra.'
}
function navigate() {
  const current = sections.find(s=>s.id===location.hash.slice(1))
  title.textContent=current?.name ?? 'Inicio'
  document.title=title.textContent+' · HBL Suite'
  document.querySelector('#path')!.textContent=current?' / '+current.name:''
  grid.toggleAttribute('hidden',!!current)
  input.parentElement!.hidden=!!current
  input.value=''
  if(current) status.textContent=current.detail+'. Sección en preparación.'
  else draw()
}
window.addEventListener('hashchange',navigate)
input.addEventListener('input',draw)
navigate()
