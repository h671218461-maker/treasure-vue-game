<template>
  <div id="app">
    <HeaderBar />
    <main class="container">
      <router-view />
    </main>
  </div>
</template>

<script>
import HeaderBar from './components/HeaderBar.vue'
export default {
  components: { HeaderBar }
}
</script>

<style>
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; margin:0; }
#app { min-height:100vh; background: linear-gradient(180deg,#f8fafc,#e6eef8); }
.container { padding: 20px; max-width: 1000px; margin: 0 auto; }
</style>
