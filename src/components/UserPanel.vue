<template>
  <div class="userpanel">
    <h3>玩家信息</h3>
    <div v-if="store.state.currentUser">
      <p>姓名：{{ store.state.currentUser.username }}</p>
      <p>累计积分：{{ store.state.currentUser.score || 0 }}</p>
      <p>本局得分：{{ store.state.score }}</p>
    </div>
    <div v-else>
      <p>未登录，请先登录</p>
    </div>
  </div>
</template>

<script>
import { inject } from 'vue'
import { storeSymbol } from '../store'
export default {
  setup(){ const store = inject(storeSymbol); return { store } }
}
</script>

<style>
.userpanel{ background:#fff; padding:12px; border-radius:8px; box-shadow:0 1px 4px rgba(0,0,0,0.04); width:220px; }
</style>
