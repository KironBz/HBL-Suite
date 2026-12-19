import { defineConfig } from 'vitest/config'
export default defineConfig({
  base: '/HBL-Suite/',
  server: { port: 5173, strictPort: true, fs:{deny:['.env','.env.*','*.{crt,pem,key}','**/.git/**','**/{private,backups,imports,exports}/**','**/*.local.json','**/*.private.*']} },
  test: {include:['tests/*.test.ts']}
})
