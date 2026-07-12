<template>
  <div class="card group hover:-translate-y-1 transition-all duration-300">
    <!-- Cover Image Placeholder -->
    <div class="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
      <span class="text-6xl text-white/50">{{ book.title.charAt(0) }}</span>
      <div class="absolute top-3 right-3">
        <span :class="book.available ? 'badge badge-available' : 'badge badge-borrowed'">
          {{ book.available ? 'Available' : 'Borrowed' }}
        </span>
      </div>
      <div class="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/50 to-transparent"></div>
    </div>

    <!-- Book Details -->
    <div class="p-5">
      <h3 class="text-lg font-bold text-gray-900 truncate" :title="book.title">
        {{ book.title }}
      </h3>
      <p class="text-sm text-gray-600 mt-1 flex items-center">
        <svg class="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        {{ book.author }}
      </p>
      
      <div class="flex flex-wrap gap-2 mt-3">
        <span class="px-2 py-1 bg-gray-100 rounded-md text-xs text-gray-600">
          {{ book.genre }}
        </span>
        <span class="px-2 py-1 bg-gray-100 rounded-md text-xs text-gray-600">
          {{ book.published_year }}
        </span>
        <span class="px-2 py-1 bg-gray-100 rounded-md text-xs text-gray-600">
          ISBN: {{ book.isbn }}
        </span>
      </div>

      <p v-if="book.description" class="text-sm text-gray-500 mt-3 line-clamp-2">
        {{ book.description }}
      </p>

      <div class="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <div class="flex items-center space-x-1 text-sm text-gray-500">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <span>{{ book.copies || 1 }} copies</span>
        </div>
        
        <div class="flex space-x-2">
          <button 
            @click="store.openEditForm(book)" 
            class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
            title="Edit"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          
          <button 
            @click="store.toggleAvailability(book.id)" 
            :class="[
              'p-2 rounded-lg transition',
              book.available ? 'text-yellow-600 hover:bg-yellow-50' : 'text-green-600 hover:bg-green-50'
            ]"
            :title="book.available ? 'Mark as Borrowed' : 'Mark as Available'"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
          
          <button 
            @click="store.deleteBook(book.id)" 
            class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            title="Delete"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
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
</script>