import {expect,test} from 'vitest'
import {search,sections} from '../src/core/sections'
test('cuatro secciones fijas',()=>expect(search('')).toHaveLength(4))
test('busca por tema y sin acentos',()=>{
  expect(search('musica')).toEqual([sections[2]])
  expect(search('Recreacion')).toEqual([sections[2]])
  expect(search('zzz')).toEqual([])
})
