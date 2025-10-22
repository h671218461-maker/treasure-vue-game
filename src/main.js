import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { storeSymbol, createStore } from './store'

const app = createApp(App)
const store = createStore()
app.provide(storeSymbol, store)
app.use(router)
app.mount('#app')
