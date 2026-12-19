import {test,expect} from '@playwright/test'
for (const width of [360,1366]) test('Inicio '+width,async({page})=>{
  await page.setViewportSize({width,height:768})
  await page.goto('./')
  await expect(page.locator('#grid a')).toHaveCount(4)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  await page.getByRole('searchbox').fill('musica')
  await page.locator('#grid a').press('Enter')
  await expect(page.locator('h1')).toHaveText('Recreación')
  await page.reload()
  await expect(page.locator('h1')).toHaveText('Recreación')
  await page.getByRole('link',{name:'Inicio',exact:true}).click()
  await expect(page.locator('#grid a')).toHaveCount(4)
})
