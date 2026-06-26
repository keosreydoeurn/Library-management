import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('users', () => {
  // State
  const users = ref([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin', borrowedBooks: [] },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'member', borrowedBooks: [1, 3] },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'member', borrowedBooks: [] }
  ])
  const currentUser = ref(null)

  // Getters
  const activeMembers = computed(() => {
    return users.value.filter(user => user.role === 'member')
  })

  const usersWithBorrowedBooks = computed(() => {
    return users.value.filter(user => user.borrowedBooks.length > 0)
  })

  const getUserById = (id) => {
    return users.value.find(user => user.id === id)
  }

  // Actions
  function addUser(userData) {
    const newUser = {
      id: users.value.length + 1,
      ...userData,
      borrowedBooks: []
    }
    users.value.push(newUser)
    return newUser
  }

  function removeUser(id) {
    users.value = users.value.filter(user => user.id !== id)
  }

  function borrowBook(userId, bookId) {
    const user = users.value.find(u => u.id === userId)
    if (user && !user.borrowedBooks.includes(bookId)) {
      user.borrowedBooks.push(bookId)
    }
  }

  function returnBook(userId, bookId) {
    const user = users.value.find(u => u.id === userId)
    if (user) {
      user.borrowedBooks = user.borrowedBooks.filter(id => id !== bookId)
    }
  }

  function setCurrentUser(user) {
    currentUser.value = user
  }

  return {
    users,
    currentUser,
    activeMembers,
    usersWithBorrowedBooks,
    getUserById,
    addUser,
    removeUser,
    borrowBook,
    returnBook,
    setCurrentUser
  }
})