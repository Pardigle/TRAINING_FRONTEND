<!--
=============================================================
  DAY 3 ASSIGNMENT — HomeView.vue
  Shows the task list with router-link navigation to each task
=============================================================
-->
<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useTaskStore } from '@/stores/taskStore'
import { storeToRefs } from 'pinia'

const route = useRoute()
const taskStore = useTaskStore()
const showErrorBanner = computed(() => route.query.error === 'notfound')

</script>

<template>
  <div class="home-view">
    <h1>📝 My Tasks</h1>

    <div class="error-banner" v-if="showErrorBanner">
      ⚠️ Task not found. Redirected back to home.
    </div>

    <nav class="page-nav">
      <RouterLink to="/about">About</RouterLink>
    </nav>

    <ul class="task-list">
      <li v-for="task in taskStore.tasks" :key="task.id">
         <RouterLink :to="`/task/${task.id}`">
          <span :class="{ done: task.done }">
            {{ task.name }}
          </span>
         </RouterLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.home-view { max-width: 520px; margin: 40px auto; padding: 24px; font-family: Arial, sans-serif; }
h1 { color: #1B2A4A; margin-bottom: 16px; }
.error-banner { background: #fef3c7; border: 1px solid #f59e0b; border-radius: 6px; padding: 10px 14px; margin-bottom: 16px; color: #92400e; font-size: 14px; }
.page-nav { margin-bottom: 20px; }
.page-nav a { color: #42B883; text-decoration: none; font-weight: 600; }
.task-list { list-style: none; padding: 0; margin: 0; }
.task-list li { padding: 12px; background: white; border-radius: 8px; margin-bottom: 8px; border: 1px solid #eee; cursor: pointer; }
.task-list li:hover { border-color: #42B883; }
.done { text-decoration: line-through; color: #9ca3af; }
</style>
