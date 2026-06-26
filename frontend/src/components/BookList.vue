<template>
  <div class="book-list">
    <div class="filters">
      <input 
        type="text" 
        v-model="store.searchQuery" 
        placeholder="Search books..."
        class="search-input"
      />
      <select v-model="store.selectedGenre" class="genre-filter">
        <option value="">All Genres</option>
        <option v-for="genre in store.genres" :key="genre" :value="genre">
          {{ genre }}
        </option>
      </select>
    </div>

    <div class="stats">
      <span>Total Books: {{ store.totalBooks }}</span>
      <span>Available: {{ store.totalAvailable }}</span>
    </div>

    <div v-if="store.loading" class="loading">Loading...</div>
    <div v-else-if="store.error" class="error">{{ store.error }}</div>
    <div v-else class="books-grid">
      <BookCard 
        v-for="book in store.filteredBooks" 
        :key="book.id" 
        :book="book"
        @edit="editBook"
        @delete="deleteBook"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useBookStore } from '../stores/bookStore'
import BookCard from './BookCard.vue'

const store = useBookStore()

const emit = defineEmits(['edit', 'delete'])

const editBook = (book) => {
  emit('edit', book)
}

const deleteBook = (id) => {
  if (confirm('Are you sure you want to delete this book?')) {
    store.deleteBook(id)
  }
}

onMounted(() => {
  store.fetchBooks()
})
</script>

<style scoped>
.book-list {
  padding: 20px;
}

.filters {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.search-input, .genre-filter {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 14px;
}

.search-input {
  flex: 1;
}

.stats {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  padding: 10px;
  background: #f5f5f5;
  border-radius: 5px;
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

.loading, .error {
  text-align: center;
  padding: 40px;
  font-size: 16px;
}

.error {
  color: #dc3545;
}
</style>