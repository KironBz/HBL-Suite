import {defineConfig} from '@playwright/test'
export default defineConfig({
  testMatch:'**/*.spec.ts',
  use:{baseURL:'http://127.0.0.1:4173/HBL-Suite/',launchOptions:{executablePath:process.env.HBL_BROWSER || undefined}},
  webServer:{command:'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',url:'http://127.0.0.1:4173/HBL-Suite/'}
})
