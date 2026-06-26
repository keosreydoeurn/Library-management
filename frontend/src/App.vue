<template>
  <div id="app">
    <header>
      <h1>📚 Library Management System</h1>
      <div class="header-actions">
        <span>Total Books: {{ bookStore.totalBooks }}</span>
        <button @click="showForm = !showForm" class="btn-add">
          {{ showForm ? 'Close Form' : 'Add Book' }}
        </button>
      </div>
    </header>

    <main>
      <BookForm 
        v-if="showForm" 
        :book="selectedBook"
        @saved="onBookSaved"
        @cancelled="onFormCancelled"
      />
      
      <div class="borrowing-section">
        <BorrowingManager />
      </div>

      <BookList 
        @edit="onEditBook"
        @delete="onDeleteBook"
      />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useBookStore } from './stores/bookStore'
import BookList from './components/BookList.vue'
import BookForm from './components/BookForm.vue'
import BorrowingManager from './components/BorrowingManager.vue'

const bookStore = useBookStore()
const showForm = ref(false)
const selectedBook = ref(null)

const onEditBook = (book) => {
  selectedBook.value = book
  showForm.value = true
}

const onDeleteBook = (id) => {
  bookStore.deleteBook(id)
}

const onBookSaved = () => {
  showForm.value = false
  selectedBook.value = null
}

const onFormCancelled = () => {
  showForm.value = false
  selectedBook.value = null
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  background: #f8f9fa;
  color: #333;
}

#app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

header {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

header h1 {
  color: #2c3e50;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.btn-add {
  background: #007bff;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.btn-add:hover {
  background: #0056b3;
}

.borrowing-section {
  margin: 20px 0;
}
</style>