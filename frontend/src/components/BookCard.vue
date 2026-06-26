<template>
  <div class="book-card" :class="{ available: book.available }">
    <h3>{{ book.title }}</h3>
    <p class="author">by {{ book.author }}</p>
    <p class="isbn">ISBN: {{ book.isbn }}</p>
    <p class="year">{{ book.published_year }}</p>
    <p class="genre">{{ book.genre }}</p>
    <p class="status">
      Status: {{ book.available ? 'Available' : 'Borrowed' }}
    </p>
    <div class="actions">
      <button @click="$emit('edit', book)" class="edit">Edit</button>
      <button @click="$emit('delete', book.id)" class="delete">Delete</button>
      <button @click="toggleAvailability" class="toggle">
        {{ book.available ? 'Mark Borrowed' : 'Mark Available' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { useBookStore } from '../stores/bookStore'

const props = defineProps({
  book: {
    type: Object,
    required: true
  }
})

const store = useBookStore()

const toggleAvailability = () => {
  store.toggleAvailability(props.book.id)
}

defineEmits(['edit', 'delete'])
</script>

<style scoped>
.book-card {
  background: white;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  padding: 15px;
  transition: all 0.3s ease;
}

.book-card.available {
  border-color: #28a745;
}

.book-card h3 {
  margin: 0 0 8px 0;
  color: #333;
}

.author {
  color: #666;
  font-style: italic;
  margin: 5px 0;
}

.genre {
  display: inline-block;
  background: #e9ecef;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  margin: 5px 0;
}

.status {
  font-weight: bold;
  margin: 10px 0;
}

.actions {
  display: flex;
  gap: 8px;
  margin-top: 10px;
  flex-wrap: wrap;
}

.actions button {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  transition: opacity 0.2s;
}

.actions button:hover {
  opacity: 0.8;
}

.edit {
  background: #007bff;
  color: white;
}

.delete {
  background: #dc3545;
  color: white;
}

.toggle {
  background: #ffc107;
  color: #333;
}
</style>