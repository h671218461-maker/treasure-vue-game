<template>
  <div class="map">
    <h2>游戏地图</h2>
    <div class="locations">
      <LocationCard v-for="loc in locations" :key="loc.id" :loc="loc" @found="onFound"/>
    </div>
  </div>
</template>

<script>
import LocationCard from './LocationCard.vue'
export default {
  components:{ LocationCard },
  data(){ 
    return {
      locations: [
        { id:1, name:'古树洞穴', difficulty:1 },
        { id:2, name:'雾之沼泽', difficulty:2 },
        { id:3, name:'铃兰花田', difficulty:1 },
        { id:4, name:'废弃灯塔', difficulty:3 },
        { id:5, name:'遗忘神庙', difficulty:4 }
      ]
    }
  },
  methods:{
    onFound(payload){
      this.$emit('found', payload)
    }
  }
}
</script>

<style>
.map { background: #fff; padding:16px; border-radius:8px; box-shadow:0 2px 6px rgba(0,0,0,0.04); }
.locations { display:flex; gap:12px; flex-wrap:wrap; margin-top:12px; }
</style>
