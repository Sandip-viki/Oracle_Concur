import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/api': {
        target: 'https://iabqiz.fa.ocs.oraclecloud.com',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, ''),
        configure: (proxy, options) => {
          proxy.on('proxyReq', (proxyReq, req, res) => {
            proxyReq.setHeader('Authorization', 'Basic ' + Buffer.from('hcm_impl_prod:Welcome@123').toString('base64'));
          });
        }
      }
    }
  },
  define: {
    'process.env': {}
  }
})