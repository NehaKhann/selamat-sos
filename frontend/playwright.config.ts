import { defineConfig } from '@playwright/test'
export default defineConfig({
 testDir:'./e2e', timeout:80000, workers:1,
 use:{baseURL:'http://127.0.0.1:5173',channel:'chrome',trace:'retain-on-failure',
  launchOptions:{args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}},
})
