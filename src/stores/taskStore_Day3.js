import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useTaskStore = defineStore('tasks', () => {
    const tasks = ref([])
    tasks.value.push({ id: 0, name: 'Defeat Ganon', done: false, dueDate: 'June 17, 2026' })
    tasks.value.push({ id: 1, name: 'Eat Lunch', done: false, dueDate: 'June 17, 2026' })
    tasks.value.push({ id: 2, name: 'Defeat Ganon', done: true, dueDate: 'June 17, 2026' })
    return { tasks }
})