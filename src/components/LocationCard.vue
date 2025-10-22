<template>
  <div class="card" @click="search">
    <h3>{{ loc.name }}</h3>
    <p>难度: {{ loc.difficulty }}</p>
    <small>点击探索</small>
  </div>
</template>

<script>
export default {
  props:['loc'],
  methods:{
    search(){
      const chance = Math.random()
      const base = 10 * this.loc.difficulty
      const found = chance > 0.4
      const points = found ? Math.floor(base + Math.random()*base) : 0
      this.$emit('found', { loc:this.loc.name, found, points })
    }
  }
}
</script>

<style>
.card{ width:180px; background:#f8fafc; padding:12px; border-radius:8px; cursor:pointer; border:1px solid #e6eef8; box-shadow:0 1px 4px rgba(0,0,0,0.03); }
.card h3{ margin:0 0 6px 0; font-size:16px; }
.card p{ margin:0 0 8px 0; color:#666; }
.card:hover{ transform:translateY(-4px); transition:0.18s; }
</style>
