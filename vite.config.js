import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest:{
        name:'Vidora - Where Conversation Comes Alive',
        short_name:'Vidora',
        description: 'Real-time video communication platform',
        theme_color:'#6366f1',
        background_color: '#000000',
        display:'standalone',
        start_url:'/',
        id:'/',
        icons:[
          {
            src:'/icons/vidoraIcon.png',
            sizes: '192x192',
            type:'image/png'
          },
          {
            src:'/icons/vidoraLogo01.png',
            sizes: '512x512',
            type:'image/png'
          }
        ],
        screenshots:[
          {
            src:'/screenshots/home.png',
            sizes: '1280x720',
            type:'image/png',
            form_factor: 'wide'
          },
          {
            src:'/screenshots/mobile.png',
            sizes: '720x1280',
            type:'image/png'
          }
        ]
      }
    })
  ],
})
