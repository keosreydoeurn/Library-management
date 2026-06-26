<template>
  <div class="book-form">
    <h2>{{ editMode ? 'Edit Book' : 'Add New Book' }}</h2>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label>Title *</label>
        <input v-model="form.title" type="text" required />
      </div>
      
      <div class="form-group">
        <label>Author *</label>
        <input v-model="form.author" type="text" required />
      </div>
      
      <div class="form-group">
        <label>ISBN *</label>
        <input v-model="form.isbn" type="text" required />
      </div>
      
      <div class="form-group">
        <label>Published Year *</label>
        <input v-model.number="form.published_year" type="number" required />
      </div>
      
      <div class="form-group">
        <label>Genre *</label>
        <input v-model="form.genre" type="text" required />
      </div>
      
      <div class="form-group">
        <label>Description</label>
        <textarea v-model="form.description" rows="3"></textarea>
      </div>
      
      <div class="form-group">
        <label>
          <input v-model="form.available" type="checkbox" />
          Available
        </label>
      </div>
      
      <div class="form-actions">
        <button type="submit" class="submit" :disabled="store.loading">
          {{ store.loading ? 'Saving...' : (editMode ? 'Update' : 'Add') }}
        </button>
        <button type="button" @click="resetForm" class="cancel">Cancel</button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useBookStore } from '../stores/bookStore'

const store = useBookStore()
const props = defineProps({
  book: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['saved', 'cancelled'])

const editMode = ref(false)
const form = ref({
  title: '',
  author: '',
  isbn: '',
  published_year: new Date().getFullYear(),
  genre: '',
  description: '',
  available: true
})

const resetForm = () => {
  form.value = {
    title: '',
    author: '',
    isbn: '',
    published_year: new Date().getFullYear(),
    genre: '',
    description: '',
    available: true
  }
  editMode.value = false
  emit('cancelled')
}

const handleSubmit = async () => {
  try {
    if (editMode.value && props.book) {
      await store.updateBook(props.book.id, form.value)
    } else {
      await store.addBook(form.value)
    }
    emit('saved')
    resetForm()
  } catch (error) {
    console.error('Error saving book:', error)
  }
}

watch(() => props.book, (newBook) => {
  if (newBook) {
    form.value = { ...newBook }
    editMode.value = true
  } else {
    resetForm()
  }
}, { immediate: true })
</script>

<style scoped>
.book-form {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  max-width: 500px;
  margin: 20px auto;
}

.book-form h2 {
  margin-top: 0;
  color: #333;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
  color: #555;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.form-group input[type="checkbox"] {
  width: auto;
  margin-right: 8px;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.form-actions button {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: opacity 0.2s;
}

.form-actions button:hover {
  opacity: 0.8;
}

.submit {
  background: #28a745;
  color: white;
  flex: 1;
}

.cancel {
  background: #6c757d;
  color: white;
}
</style>