import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './assets/styles/main.css'

const app = createApp(App)

// 创建Pinia状态管理
const pinia = createPinia()
app.use(pinia)

app.mount('#app')
