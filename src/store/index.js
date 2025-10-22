import { reactive } from 'vue'

export const storeSymbol = Symbol('store')

export function createStore() {
  const users = JSON.parse(localStorage.getItem('tg_users') || '[]')
  const currentUser = JSON.parse(localStorage.getItem('tg_currentUser') || 'null')
  const state = reactive({
    users,
    currentUser,
    score: 0
  })

  function saveUsers() {
    localStorage.setItem('tg_users', JSON.stringify(state.users))
  }
  function login(username) {
    let u = state.users.find(x=>x.username===username)
    if (!u) {
      u = { username, score: 0 }
      state.users.push(u)
      saveUsers()
    }
    state.currentUser = u
    localStorage.setItem('tg_currentUser', JSON.stringify(u))
  }
  function logout() {
    state.currentUser = null
    localStorage.removeItem('tg_currentUser')
  }
  function addScore(points) {
    state.score += points
    if (state.currentUser) {
      state.currentUser.score = (state.currentUser.score || 0) + points
      saveUsers()
      localStorage.setItem('tg_currentUser', JSON.stringify(state.currentUser))
    }
  }
  function resetScore() {
    state.score = 0
  }

  return { state, login, logout, addScore, resetScore, saveUsers }
}
