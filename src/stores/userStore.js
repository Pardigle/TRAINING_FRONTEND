// EXTENSION
// ---------
//  - Add a userStore.js with: currentUser (name), isLoggedIn (bool)
//  - Display the current user's name in the app header
//  - Add a "login" action that sets the user name
//  - Add pinia-plugin-persistedstate to persist tasks to localStorage:
//      npm install pinia-plugin-persistedstate

import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// TODO 1: Export a useTaskStore function using defineStore
// The store ID is 'tasks' — this appears in Vue DevTools
export const useUserStore = defineStore('users', () => {

    const currentUser = ref('')
    const isLoggedIn = ref(false)

    function login(name) {
        if (name === null || !name.trim()) {
            return
        }

        isLoggedIn.value = true
        currentUser.value = name
    }
    
    return { currentUser, isLoggedIn, login }
})