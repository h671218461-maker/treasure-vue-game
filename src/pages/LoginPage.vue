<template>
  <div style="max-width:420px;">
    <h2>登录 / 注册</h2>
    <form @submit.prevent="doLogin">
      <label>用户名：</label>
      <input v-model="username" required />
      <div style="margin-top:12px;">
        <button type="submit">登录 / 注册</button>
      </div>
    </form>
  </div>
</template>

<script>
import { ref, inject } from 'vue'
import { storeSymbol } from '../store'
import { useRouter } from 'vue-router'
export default {
  setup(){
    const username = ref('')
    const store = inject(storeSymbol)
    const router = useRouter()
    function doLogin(){
      const name = username.value.trim()
      if(!name) return alert('请输入用户名')
      store.login(name)
      router.push('/game')
    }
    return { username, doLogin }
  }
}
</script>

<style>
input{ padding:8px; width:100%; box-sizing:border-box; margin-top:6px; }
button{ padding:8px 12px; border-radius:6px; border:none; background:#1f8ef1; color:#fff; cursor:pointer; }
</style>
