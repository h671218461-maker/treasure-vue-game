<template>
  <div v-if="visible" class="overlay" @click.self="close">
    <div class="modal">
      <h3 v-if="data.found">恭喜！在 {{ data.loc }} 找到宝藏</h3>
      <h3 v-else>可惜，{{ data.loc }} 没有找到宝藏</h3>
      <p v-if="data.found">获得积分：{{ data.points }}</p>
      <button @click="close">确定</button>
    </div>
  </div>
</template>

<script>
export default {
  props:{ visible:{type:Boolean,default:false}, data:{type:Object,default:()=>({})} },
  methods:{ close(){ this.$emit('close') } }
}
</script>

<style>
.overlay{ position:fixed; inset:0; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,0.4); }
.modal{ background:#fff; padding:20px; border-radius:8px; min-width:280px; text-align:center; }
button{ margin-top:12px; padding:8px 12px; border-radius:6px; border:none; background:#1f8ef1; color:#fff; cursor:pointer; }
</style>
