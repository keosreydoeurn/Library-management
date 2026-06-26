import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

export const useBookStore = defineStore('books', () => {
  // State
  const books = ref([])
  const loading = ref(false)
  const error = ref(null)
  const searchQuery = ref('')
  const selectedGenre = ref('')
  const currentBook = ref(null)

  // Getters
  const availableBooks = computed(() => {
    return books.value.filter(book => book.available)
  })

  const filteredBooks = computed(() => {
    let filtered = books.value
    
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      filtered = filtered.filter(book => 
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.isbn.includes(query)
      )
    }
    
    if (selectedGenre.value) {
      filtered = filtered.filter(book => 
        book.genre === selectedGenre.value
      )
    }
    
    return filtered
  })

  const genres = computed(() => {
    const genreSet = new Set(books.value.map(book => book.genre))
    return Array.from(genreSet)
  })

  const totalBooks = computed(() => books.value.length)
  const totalAvailable = computed(() => availableBooks.value.length)

  // Actions
  async function fetchBooks() {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get(`${API_URL}/books`)
      books.value = response.data
    } catch (err) {
      error.value = 'Failed to fetch books'
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  async function addBook(bookData) {
    loading.value = true
    error.value = null
    try {
      const response = await axios.post(`${API_URL}/books`, bookData)
      books.value.push(response.data)
      return response.data
    } catch (err) {
      error.value = 'Failed to add book'
      console.error(err)
      throw err
    } finally {
      loading.value = false
    }
  }

  async function updateBook(id, bookData) {
    loading.value = true
    error.value = null
    try {
      const response = await axios.put(`${API_URL}/books/${id}`, bookData)
      const index = books.value.findIndex(book => book.id === id)
      if (index !== -1) {
        books.value[index] = response.data
      }
      return response.data
    } catch (err) {
      error.value = 'Failed to update book'
      console.error(err)
      throw err
    } finally {
      loading.value = false
    }
  }

  async function deleteBook(id) {
    loading.value = true
    error.value = null
    try {
      await axios.delete(`${API_URL}/books/${id}`)
      books.value = books.value.filter(book => book.id !== id)
    } catch (err) {
      error.value = 'Failed to delete book'
      console.error(err)
      throw err
    } finally {
      loading.value = false
    }
  }

  async function toggleAvailability(id) {
    const book = books.value.find(b => b.id === id)
    if (book) {
      await updateBook(id, { ...book, available: !book.available })
    }
  }

  function setSearchQuery(query) {
    searchQuery.value = query
  }

  function setSelectedGenre(genre) {
    selectedGenre.value = genre
  }

  function setCurrentBook(book) {
    currentBook.value = book
  }

  return {
    // State
    books,
    loading,
    error,
    searchQuery,
    selectedGenre,
    currentBook,
    
    // Getters
    availableBooks,
    filteredBooks,
    genres,
    totalBooks,
    totalAvailable,
    
    // Actions
    fetchBooks,
    addBook,
    updateBook,
    deleteBook,
    toggleAvailability,
    setSearchQuery,
    setSelectedGenre,
    setCurrentBook
  }
})