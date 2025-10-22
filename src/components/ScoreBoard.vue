<template>
  <div class="board">
    <h3>排行榜 (本地)</h3>
    <table>
      <thead><tr><th>排名</th><th>玩家</th><th>积分</th></tr></thead>
      <tbody>
        <tr v-for="(u,i) in sorted" :key="u.username"><td>{{ i+1 }}</td><td>{{ u.username }}</td><td>{{ u.score || 0 }}</td></tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { inject, computed } from 'vue'
import { storeSymbol } from '../store'
export default {
  setup(){
    const store = inject(storeSymbol)
    const sorted = computed(()=>[...store.state.users].sort((a,b)=> (b.score||0)-(a.score||0)))
    return { sorted }
  }
}
</script>

<style>
.board{ background:#fff; padding:12px; border-radius:8px; box-shadow:0 1px 4px rgba(0,0,0,0.04); margin-top:12px; }
table{ width:100%; border-collapse:collapse; }
th,td{ text-align:left; padding:6px 8px; border-bottom:1px solid #f0f4f8; }
</style>
