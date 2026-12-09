import {defineConfig,devices} from '@playwright/test';
export default defineConfig({testDir:'./e2e',workers:1,timeout:90000,use:{baseURL:'http://localhost:3100',...devices['Desktop Chrome'],trace:'retain-on-failure'},webServer:{command:'npm run dev -- --port 3100',url:'http://localhost:3100',reuseExistingServer:false,timeout:120000}});
