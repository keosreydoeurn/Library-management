<template>
  <div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 shadow-2xl">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-bold text-gray-900">
          {{ store.isEditing ? 'Edit Book' : 'Add New Book' }}
        </h2>
        <button @click="store.closeForm" class="text-gray-400 hover:text-gray-600 transition">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input
              id="book-title"
              v-model="form.title"
              type="text"
              required
              class="input-field"
              placeholder="Enter book title"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Author *</label>
            <input
              v-model="form.author"
              type="text"
              required
              class="input-field"
              placeholder="Enter author name"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">ISBN *</label>
            <input
              v-model="form.isbn"
              type="text"
              required
              class="input-field"
              placeholder="Enter ISBN"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Published Year *</label>
            <input
              v-model.number="form.published_year"
              type="number"
              required
              class="input-field"
              placeholder="e.g., 2024"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Genre *</label>
            <input
              v-model="form.genre"
              type="text"
              required
              class="input-field"
              placeholder="e.g., Fiction, Science"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Copies</label>
            <input
              v-model.number="form.copies"
              type="number"
              min="1"
              class="input-field"
              placeholder="Number of copies"
            />
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            v-model="form.description"
            rows="3"
            class="input-field"
            placeholder="Book description (optional)"
          ></textarea>
        </div>

        <div class="flex items-center space-x-3">
          <input
            v-model="form.available"
            type="checkbox"
            id="available"
            class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <label for="available" class="text-sm font-medium text-gray-700">
            Available for borrowing
          </label>
        </div>

        <div
          v-if="store.error"
          class="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm"
        >
          {{ store.error }}
        </div>

        <div class="flex space-x-3 pt-4">
          <button
            type="submit"
            class="btn-primary flex-1"
            :disabled="store.loading"
          >
            <span v-if="store.loading" class="inline-block animate-spin mr-2">⏳</span>
            {{ store.isEditing ? 'Update Book' : 'Add Book' }}
          </button>
          <button
            type="button"
            @click="store.closeForm"
            class="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useBookStore } from '../stores/bookStore'

const store = useBookStore()

const form = ref({
  title: '',
  author: '',
  isbn: '',
  published_year: new Date().getFullYear(),
  genre: '',
  description: '',
})

const resetForm = () => {
  form.value = {
    title: '',
    author: '',
    isbn: '',
    published_year: new Date().getFullYear(),
    genre: '',
    description: '',
    available: true,
    copies: 1
  }
}

const handleSubmit = async () => {
  try {
    if (store.isEditing && store.currentBook) {
      await store.updateBook(store.currentBook.id, form.value)
    } else {
      await store.addBook(form.value)
    }

    // After create/update: close modal and clear form
    store.closeForm()
    resetForm()

    // Refresh list if needed (in case dashboard relies on server state)
    await store.fetchBooks?.()
  } catch (error) {
    console.error('Error saving book:', error)
  }
}


watch(() => store.currentBook, (newBook) => {
  if (newBook) {
    form.value = { ...newBook }
  } else {
    resetForm()
  }
}, { immediate: true })

watch(() => store.showForm, (show) => {
  if (!show) {
    resetForm()
  }
})
</script>