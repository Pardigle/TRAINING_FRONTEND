<!--
=============================================================
  DAY 5 ASSIGNMENT — TodoListView.vue
  Uses useFetch() to load and display todos from JSONPlaceholder
=============================================================
-->
<script setup>
import { ref, computed } from 'vue'
import { useFetch } from '@/composables/useFetch'

const filter = ref('done') // 'all' | 'done' | 'pending'

const { data: todos, loading, error } = useFetch('https://jsonplaceholder.typicode.com/todos')

const filteredTodos = computed(() => {
  if (!todos.value) return [] // still loading
  if (filter.value === 'all') return todos.value.slice(0, 20)
  if (filter.value === 'done') return todos.value.filter(todo => todo.completed)
  if (filter.value === 'pending') return todos.value.filter(todo => !todo.completed)
  return []
})

</script>

<template>
  <div class="todo-view">
    <h1>📋 Todo List</h1>
    <p class="subtitle">Loaded from JSONPlaceholder API</p>

    <p v-if="loading"> loading... </p>

     <p v-if="error"> {{ error }} </p>

    <div v-if="!loading && !error">
      <div class="filters">
         <button @click="filter='all'" :class="{ active: filter === 'all' }"> All </button>
         <button @click="filter='done'" :class="{ active: filter === 'done' }"> Done </button>
         <button @click="filter='pending'" :class="{ active: filter === 'pending' }"> Pending </button>
      </div>

      <ul class="todo-list">
        <li v-for="todo in filteredTodos">
          <input type="checkbox" :checked="todo.completed" disabled></input>
          <span> {{ todo.title }} </span>
        </li>
      </ul>

      <p>
        {{ filteredTodos.length }} items
      </p>
    </div>
  </div>
</template>

<style scoped>
.todo-view { max-width: 560px; margin: 40px auto; padding: 24px; font-family: Arial, sans-serif; }
h1 { color: #1B2A4A; margin-bottom: 4px; }
.subtitle { color: #9ca3af; font-size: 13px; margin-bottom: 20px; }
.loading { text-align: center; padding: 48px; color: #42B883; font-size: 16px; }
.error-box { background: #fef2f2; border: 1px solid #fca5a5; border-radius: 8px; padding: 16px; color: #dc2626; }
.filters { display: flex; gap: 8px; margin-bottom: 16px; }
.filters button { padding: 6px 16px; border: 1px solid #ddd; border-radius: 20px; background: white; cursor: pointer; font-size: 13px; }
.filters button.active { background: #42B883; color: white; border-color: #42B883; }
.todo-list { list-style: none; padding: 0; margin: 0; }
.todo-list li { display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: white; border-radius: 6px; margin-bottom: 6px; border: 1px solid #eee; font-size: 14px; }
.todo-list li.done-item { opacity: 0.6; }
.todo-list li span { flex: 1; }
.completed-text { text-decoration: line-through; color: #9ca3af; }
.count { font-size: 13px; color: #9ca3af; margin-top: 12px; text-align: right; }
</style>
