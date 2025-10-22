<template>
  <header class="header">
    <h1 @click="goHome" class="title">🔎 寻宝游戏 (Vue3)</h1>
    <nav>
      <button @click="go('/')" class="nav-btn">首页</button>
      <button @click="go('/game')" class="nav-btn">开始游戏</button>
      <button @click="go('/rank')" class="nav-btn">排行榜</button>
      <button v-if="!store.state.currentUser" @click="go('/login')" class="nav-btn">登录/注册</button>
      <span v-else class="user">当前玩家：{{ store.state.currentUser.username }} (<a @click="logout">退出</a>)</span>
    </nav>
  </header>
</template>

<script>
import { inject } from 'vue'
import { storeSymbol } from '../store'
import { useRouter } from 'vue-router'

export default {
  setup(){
    const store = inject(storeSymbol)
    const router = useRouter()
    function go(path){ router.push(path) }
    function goHome(){ router.push('/') }
    function logout(){ store.logout(); router.push('/') }
    return { store, go, goHome, logout }
  }
}
</script>

<style>
.header { display:flex; justify-content:space-between; align-items:center; padding:12px 20px; background:#fff; box-shadow:0 2px 6px rgba(0,0,0,0.06); border-radius:8px; margin:10px 0; }
.title { cursor:pointer; margin:0; font-size:18px; }
nav { display:flex; gap:8px; align-items:center; }
.nav-btn { padding:6px 10px; border-radius:6px; border:none; background:#1f8ef1; color:#fff; cursor:pointer; }
.user { font-size:14px; }
a { color:#1f8ef1; cursor:pointer; text-decoration:underline; }
</style>
