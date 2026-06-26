import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useBookStore } from './bookStore'
import { useUserStore } from './userStore'

export const useBorrowingStore = defineStore('borrowing', () => {
  // State
  const borrowings = ref([])
  const loading = ref(false)
  const error = ref(null)

  // Get other stores
  const bookStore = useBookStore()
  const userStore = useUserStore()

  // Getters
  const activeBorrowings = computed(() => {
    return borrowings.value.filter(b => !b.returned)
  })

  const overdueBorrowings = computed(() => {
    const now = new Date()
    return borrowings.value.filter(b => {
      if (b.returned) return false
      const dueDate = new Date(b.dueDate)
      return dueDate < now
    })
  })

  const borrowingHistory = computed(() => {
    return borrowings.value.filter(b => b.returned)
  })

  const getBorrowingsByUser = (userId) => {
    return borrowings.value.filter(b => b.userId === userId)
  }

  const getBorrowingsByBook = (bookId) => {
    return borrowings.value.filter(b => b.bookId === bookId)
  }

  // Actions
  function borrowBook(userId, bookId, dueDays = 14) {
    loading.value = true
    error.value = null
    
    try {
      const dueDate = new Date()
      dueDate.setDate(dueDate.getDate() + dueDays)
      
      const borrowing = {
        id: borrowings.value.length + 1,
        userId,
        bookId,
        borrowDate: new Date(),
        dueDate: dueDate,
        returned: false,
        returnDate: null
      }
      
      borrowings.value.push(borrowing)
      
      // Update user's borrowed books
      userStore.borrowBook(userId, bookId)
      
      // Update book availability
      bookStore.toggleAvailability(bookId)
      
      return borrowing
    } catch (err) {
      error.value = 'Failed to borrow book'
      console.error(err)
      throw err
    } finally {
      loading.value = false
    }
  }

  function returnBook(borrowingId) {
    loading.value = true
    error.value = null
    
    try {
      const borrowing = borrowings.value.find(b => b.id === borrowingId)
      if (borrowing) {
        borrowing.returned = true
        borrowing.returnDate = new Date()
        
        // Update user's borrowed books
        userStore.returnBook(borrowing.userId, borrowing.bookId)
        
        // Update book availability
        bookStore.toggleAvailability(borrowing.bookId)
      }
    } catch (err) {
      error.value = 'Failed to return book'
      console.error(err)
      throw err
    } finally {
      loading.value = false
    }
  }

  function getBorrowingDetails(borrowingId) {
    const borrowing = borrowings.value.find(b => b.id === borrowingId)
    if (!borrowing) return null
    
    const book = bookStore.books.find(b => b.id === borrowing.bookId)
    const user = userStore.getUserById(borrowing.userId)
    
    return {
      ...borrowing,
      bookTitle: book?.title || 'Unknown Book',
      userName: user?.name || 'Unknown User'
    }
  }

  function isBookAvailable(bookId) {
    const active = activeBorrowings.value.filter(b => b.bookId === bookId)
    return active.length === 0
  }

  return {
    // State
    borrowings,
    loading,
    error,
    
    // Getters
    activeBorrowings,
    overdueBorrowings,
    borrowingHistory,
    getBorrowingsByUser,
    getBorrowingsByBook,
    
    // Actions
    borrowBook,
    returnBook,
    getBorrowingDetails,
    isBookAvailable
  }
})