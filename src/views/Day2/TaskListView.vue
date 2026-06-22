<!--
=============================================================
  DAY 2 ASSIGNMENT — TaskListView.vue (Parent Component)
  This file renders a list of TaskCard components.
=============================================================
-->
<script setup>
import { ref } from 'vue'
import TaskCard from './TaskCard.vue'

const tasks = ref([])
tasks.value.push({ id: 0, name: 'Go home', done: false, dueDate: "June 16, 2026" })
tasks.value.push({ id: 1, name: 'Finish Zelda BOTW', done: false, dueDate: "June 16, 2026" })
tasks.value.push({ id: 2, name: 'Go to sleep :)', done: false, dueDate: "June 16, 2026" })
tasks.value.push({ id: 3, name: 'Wake up', done: false, dueDate: "June 16, 2026" })

function handleComplete(id) {
  for (let i = 0; i < tasks.value.length; i++) {
    if (id == tasks.value[i].id) {
      tasks.value[i].done = !tasks.value[i].done
    }
  }
}

function handleDelete(id) {
  for (let i = 0; i < tasks.value.length; i++) {
    if (id == tasks.value[i].id) {
      tasks.value.splice(i, 1)
      return
    }
  }
}
</script>

<template>
  <div class="task-list-view">
    <h1>My Tasks</h1>

    <TaskCard
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      @complete="handleComplete"
      @delete="handleDelete"
    >
      <template #meta>
        Due: {{ task.dueDate }}
      </template>
    </TaskCard>

    <p v-if="tasks.length < 1">No tasks yet.</p>

  </div>
</template>

<style scoped>
.task-list-view {
  max-width: 520px;
  margin: 40px auto;
  padding: 24px;
  font-family: Arial, sans-serif;
}
h1 { color: #1B2A4A; margin-bottom: 24px; }
</style>
