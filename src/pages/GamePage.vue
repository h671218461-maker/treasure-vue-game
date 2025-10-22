<template>
  <div style="display:flex; gap:16px;">
    <div style="flex:1">
      <TreasureMap @found="onFound" />
      <TreasureModal :visible="modalVisible" :data="modalData" @close="modalVisible=false"/>
    </div>
    <aside style="width:260px;">
      <UserPanel />
      <div style="margin-top:12px;">
        <button @click="reset">重新开始本局</button>
      </div>
      <ScoreBoard />
    </aside>
  </div>
</template>

<script>
import { inject, ref } from 'vue'
import TreasureMap from '../components/TreasureMap.vue'
import TreasureModal from '../components/TreasureModal.vue'
import UserPanel from '../components/UserPanel.vue'
import ScoreBoard from '../components/ScoreBoard.vue'
import { storeSymbol } from '../store'

export default {
  components:{ TreasureMap, TreasureModal, UserPanel, ScoreBoard },
  setup(){
    const store = inject(storeSymbol)
    const modalVisible = ref(false)
    const modalData = ref({})
    function onFound(payload){
      modalData.value = payload
      modalVisible.value = true
      if(payload.found){
        store.addScore(payload.points)
      }
    }
    function reset(){
      store.resetScore()
    }
    return { modalVisible, modalData, onFound, reset, store }
  }
}
</script>
