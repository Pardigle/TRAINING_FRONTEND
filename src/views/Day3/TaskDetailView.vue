<!--
=============================================================
  DAY 3 ASSIGNMENT — TaskDetailView.vue
  Displays full details for a single task
=============================================================
-->
<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTaskStore } from '@/stores/taskStore'

const route = useRoute()
const router = useRouter()
const taskStore = useTaskStore()
// Use storeToRefs when mutating data to ensure data is reactive.

const task = computed(() => taskStore.tasks.find(t => t.id === Number(route.params.id)))

function goBack() {
  router.push('/home')
}
</script>

<template>
  <div class="detail-view">

    <div v-if="task">
        <button class="back-btn" @click="goBack">← Back</button>

        <h1> {{ task.name }}</h1>
        <p>Status: <span v-if="task.done"> Done </span> <span v-else> Not Done </span></p>
        <p>Due: {{ task.dueDate }}</p>

    </div>

    <div v-if="false">
      <p>Task not found.</p>
      <button @click="goBack">Go Back</button>
    </div>
  </div>
</template>

<style scoped>
.detail-view { max-width: 520px; margin: 40px auto; padding: 24px; font-family: Arial, sans-serif; }
.back-btn { background: none; border: 1px solid #ddd; border-radius: 6px; padding: 6px 14px; cursor: pointer; margin-bottom: 20px; }
.back-btn:hover { background: #f3f4f6; }
h1 { color: #1B2A4A; font-size: 24px; margin-bottom: 12px; }
p { color: #4A5568; font-size: 15px; margin: 6px 0; }
</style>
