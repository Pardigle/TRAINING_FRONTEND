<!--
=============================================================
  DAY 1 ASSIGNMENT — Reactive Task Counter App
  Topic: Vue 3 Composition API (ref, computed, v-model, v-for)
  Time: 60 minutes
=============================================================

OBJECTIVE
---------
Build a reactive task management app that demonstrates Vue 3's
reactivity system. You will use ref(), computed(), v-model, v-for,
and event handling — the core building blocks of every Vue app.

WHAT TO BUILD
-------------
A single-file Vue component (this file) that:

  1. Has a text input + "Add Task" button to create new tasks.
  2. Displays the task list, each item with:
       - A checkbox to mark it as done
       - The task name (strike-through when done)
       - A "Remove" button
  3. Shows a live stats bar:
       Total Tasks | Done: X | Pending: X
  4. Shows an empty state message when there are no tasks.

REQUIREMENTS (Acceptance Criteria)
------------------------------------
  [x] Use ref() for the text input value
  [x] Use ref() for the tasks array
  [x] Use computed() for total, done, and pending counts
  [x] Use v-model on the text input
  [x] Use v-for with :key to render the task list
  [x] Use @keyup.enter on the input to also trigger addTask
  [x] Prevent adding empty/whitespace-only tasks
  [x] Clear the input after adding a task

EXTENSION (if you finish early)
---------------------------------
  - Add a filter bar: All | Done | Pending — filters the visible list
  - Add a "Clear All Done" button that removes all completed tasks
  - Add a task priority: Low / Medium / High (use a <select> dropdown)

HINTS (read only if stuck)
---------------------------
  Hint 1: import { ref, computed } from 'vue'
  Hint 2: tasks.value.push({ id: Date.now(), name: '...', done: false })
  Hint 3: computed(() => tasks.value.filter(t => t.done).length)
  Hint 4: For :class strikethrough — :class="{ done: task.done }"
  Hint 5: v-model on a checkbox binds to a boolean — v-model="task.done"
  Hint 6: To prevent empty tasks — if (!newTaskName.value.trim()) return

FILE STRUCTURE (this is a single-file component)
-------------------------------------------------
  <script setup>  — all your reactive logic goes here
  <template>      — your HTML markup
  <style scoped>  — your CSS (scoped = only applies to this component)
=============================================================
-->

<script setup>
import { ref, computed } from 'vue'

const newTaskName  = ref('')
const tasks        = ref([])
const activeFilter = ref('all')

const totalCount   = computed(() => tasks.value.length)
const doneCount    = computed(() => tasks.value.filter(task => task.done).length)
const pendingCount = computed(() => totalCount.value - doneCount.value)

function addTask() {
  // Adding tasks must reject empty or whitespace inputs.
  if (newTaskName.value === null || !newTaskName.value.trim()) {
    return
  }

  // Assume default low priority and pending status.
  tasks.value.push({ 
    id: Date.now(), 
    name: newTaskName.value,
    priority: 'Low',
    done: false 
  })

  // Input must be cleared after creation.
  newTaskName.value = "";
}

function toggleTask(id) {
  for (let i = 0; i < tasks.value.length; i++) {
    if (tasks.value[i].id == id) {
      tasks.value.done = !tasks.value.done
      return
    }
  }
}

function removeTask(id) {
  for (let i = 0; i < tasks.value.length; i++) {
    if (tasks.value[i].id == id) {
      tasks.value.splice(i, 1)
      return
    }
  }
}

function changeFilter(scope) {
  activeFilter.value = scope;
}


function isActiveFilter(scope) {
  if (activeFilter.value === scope) {
    return true
  }
  return false
}


function isUnderFilter(task) {
  switch (activeFilter.value) {
    case 'done':
      return task.done
    case 'pending':
      return !task.done
    default:
      return true
  }
}

function clearAll() {
  tasks.value = tasks.value.filter(task => !task.done)
}
</script>

<template>
  <div class="app">
    <h1>Task Counter</h1>

    <div class="input-row">
      <input 
      v-model="newTaskName" 
      @keyup.enter="addTask()" 
      placeholder="Enter a task...">
      <button @click="addTask()"> Add task </button>
    </div>

    <div class="stats">
      <p>
        Total: {{ totalCount }} | Done: {{ doneCount }} | Pending: {{ pendingCount }}
      </p>
    </div>

    <div class="clearall-row">
      <button class="clearall-button" @click="clearAll()"> Clear all done </button>
    </div>

    <div class="filter-row">
      <button 
        class="filter-button"
        :class="{ 'selected': isActiveFilter('all') }"
        @click="changeFilter('all')"
      >All</button>
      <button         
        class="filter-button"
        :class="{ 'selected': isActiveFilter('done') }"
        @click="changeFilter('done')"
      >Done</button>
      <button       
        class="filter-button"
        :class="{ 'selected': isActiveFilter('pending') }"
        @click="changeFilter('pending')"
      >Pending</button>
    </div>

    <p v-if="totalCount < 1" class="empty">No tasks yet. Add one above!</p>

    <ul class="task-list">
      <div v-for="task in tasks">
        <li :key="task.id" v-if="isUnderFilter(task)">
          <input type="checkbox" v-model="task.done" @click="toggleTask(task.id)">
          <span :class="{ 'done': task.done }"> {{ task.name }} </span>
          <select v-model="task.priority">
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <button @click="removeTask(task.id)">X</button>
        </li>
      </div>
    </ul>
  </div>
</template>

<style scoped>
.app {
  max-width: 480px;
  margin: 40px auto;
  font-family: Arial, sans-serif;
  padding: 24px;
  background: #f9fafb;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}

h1 { color: #1B2A4A; margin-bottom: 20px; }

.input-row {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.input-row input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
}

.input-row button {
  padding: 8px 16px;
  background: #42B883;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
}

.stats {
  display: flex;
  justify-content: center;
  font-size: 13px;
  color: #666;
  margin-bottom: 16px;
  padding: 8px 12px;
  background: #e9f7f0;
  border-radius: 6px;
}

.empty {
  text-align: center;
  color: #aaa;
  font-style: italic;
  margin: 32px 0;
}

.task-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.task-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: white;
  border-radius: 6px;
  margin-bottom: 8px;
  border: 1px solid #eee;
}

.task-list li span {
  flex: 1;
  font-size: 14px;
}

.done {
  text-decoration: line-through;
  color: #aaa;
}

.task-list li button {
  padding: 4px 10px;
  background: #fee2e2;
  color: #dc2626;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.filter-row {
  display: flex;
  gap: 4px;
  margin-bottom: 15px;
}

.filter-button {
  border: solid 1px;
  border-radius: 20px;
  padding: 5px 10px;
  color: 
  #4d4d4d;
  border-color: #878787;
  background-color: #ffffff;
  cursor: pointer;
  font-weight: 400;
}

.filter-button.selected {
  border-radius: 20px;
  padding: 5px 10px;
  color: #ffffff;
  border-color: #42B883;
  background-color: #42B883;
  font-weight: 400;
}

.clearall-row {
  display: flex;
  justify-content: center;
}

.clearall-button {
  border: none;
  border-radius: 5px;
  margin-bottom: 15px;
  padding: 10px;
  color: #ffffff;
  background-color: #969696;
  cursor: pointer;
  font-weight: 400;
}
</style>
