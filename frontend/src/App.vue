<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div class="container mx-auto px-4 py-6">
        <div class="flex flex-col md:flex-row items-center justify-between">
          <div class="flex items-center space-x-3">
            <div class="p-2 bg-white/20 rounded-lg">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div>
              <h1 class="text-2xl md:text-3xl font-bold">Library Management</h1>
              <p class="text-sm text-blue-100">Manage your books efficiently</p>
            </div>
          </div>
          
          <div class="flex items-center space-x-4 mt-4 md:mt-0">
            <div class="bg-white/10 px-4 py-2 rounded-lg text-sm">
              <span class="font-semibold">{{ bookStore.totalBooks }}</span> Total Books
            </div>
            <div class="bg-white/10 px-4 py-2 rounded-lg text-sm">
              <span class="font-semibold text-green-300">{{ bookStore.totalAvailable }}</span> Available
            </div>
            <div class="bg-white/10 px-4 py-2 rounded-lg text-sm">
              <span class="font-semibold text-yellow-300">{{ bookStore.totalBorrowed }}</span> Borrowed
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="container mx-auto px-4 py-8">
      <BookList />
    </main>

    <!-- Book Form Modal -->
    <BookForm v-if="bookStore.showForm" />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useBookStore } from './stores/bookStore'
import BookList from './components/BookList.vue'
import BookForm from './components/BookForm.vue'

const bookStore = useBookStore()

onMounted(() => {
  bookStore.fetchBooks()
})
</script>