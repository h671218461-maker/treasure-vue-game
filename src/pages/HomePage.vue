<template>
  <div>
    <h2>欢迎来到寻宝游戏</h2>
    <p>使用 Vue3 + Vite 重构示例，包含用户系统与排行榜。</p>
    <div style="display:flex; gap:16px; margin-top:12px;">
      <div style="flex:1">
        <img src="/src/assets/treasure.png" alt="treasure" style="max-width:100%; border-radius:8px;">
      </div>
      <div style="flex:2">
        <p>说明：</p>
        <ul>
          <li>点击“开始游戏”进入地图，选择地点进行探索。</li>
          <li>需要登录后积分才会记录到排行榜。</li>
          <li>排行榜将基于本地存储显示结果。</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
export default {}
</script>
