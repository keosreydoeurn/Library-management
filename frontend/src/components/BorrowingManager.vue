<template>
  <div class="borrowing-manager">
    <h3>Borrowing Management</h3>
    
    <div class="borrowing-controls">
      <select v-model="selectedUserId" class="user-select">
        <option value="">Select User</option>
        <option v-for="user in userStore.users" :key="user.id" :value="user.id">
          {{ user.name }} ({{ user.role }})
        </option>
      </select>
      
      <select v-model="selectedBookId" class="book-select">
        <option value="">Select Book</option>
        <option v-for="book in bookStore.availableBooks" :key="book.id" :value="book.id">
          {{ book.title }} - {{ book.author }}
        </option>
      </select>
      
      <button @click="handleBorrow" class="borrow-btn" :disabled="!selectedUserId || !selectedBookId">
        Borrow Book
      </button>
    </div>

    <div class="borrowing-stats">
      <span>Active Borrowings: {{ borrowingStore.activeBorrowings.length }}</span>
      <span class="overdue" v-if="borrowingStore.overdueBorrowings.length > 0">
        Overdue: {{ borrowingStore.overdueBorrowings.length }}
      </span>
    </div>

    <div class="borrowing-list">
      <h4>Active Borrowings</h4>
      <div v-for="borrowing in borrowingStore.activeBorrowings" :key="borrowing.id" class="borrowing-item">
        <div class="borrowing-info">
          <span class="book-title">{{ getBookTitle(borrowing.bookId) }}</span>
          <span class="user-name">{{ getUserName(borrowing.userId) }}</span>
          <span class="due-date">Due: {{ formatDate(borrowing.dueDate) }}</span>
          <span class="days-left" :class="{ overdue: isOverdue(borrowing) }">
            {{ getDaysLeft(borrowing) }}
          </span>
        </div>
        <button @click="handleReturn(borrowing.id)" class="return-btn">Return</button>
      </div>
      <p v-if="borrowingStore.activeBorrowings.length === 0" class="empty">
        No active borrowings
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useBookStore } from '../stores/bookStore'
import { useUserStore } from '../stores/userStore'
import { useBorrowingStore } from '../stores/borrowingStore'

const bookStore = useBookStore()
const userStore = useUserStore()
const borrowingStore = useBorrowingStore()

const selectedUserId = ref('')
const selectedBookId = ref('')

const getBookTitle = (bookId) => {
  const book = bookStore.books.find(b => b.id === bookId)
  return book ? book.title : 'Unknown'
}

const getUserName = (userId) => {
  const user = userStore.getUserById(userId)
  return user ? user.name : 'Unknown'
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString()
}

const isOverdue = (borrowing) => {
  return new Date(borrowing.dueDate) < new Date()
}

const getDaysLeft = (borrowing) => {
  const now = new Date()
  const due = new Date(borrowing.dueDate)
  const diff = Math.ceil((due - now) / (1000 * 60 * 60 * 24))
  return diff > 0 ? `${diff} days left` : 'OVERDUE'
}

const handleBorrow = () => {
  if (selectedUserId.value && selectedBookId.value) {
    try {
      borrowingStore.borrowBook(
        parseInt(selectedUserId.value), 
        parseInt(selectedBookId.value)
      )
      selectedUserId.value = ''
      selectedBookId.value = ''
    } catch (error) {
      console.error('Failed to borrow book:', error)
    }
  }
}

const handleReturn = (borrowingId) => {
  if (confirm('Return this book?')) {
    borrowingStore.returnBook(borrowingId)
  }
}
</script>

<style scoped>
.borrowing-manager {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.borrowing-controls {
  display: flex;
  gap: 10px;
  margin: 15px 0;
  flex-wrap: wrap;
}

.borrowing-controls select,
.borrowing-controls button {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.borrowing-controls select {
  flex: 1;
  min-width: 150px;
}

.borrow-btn {
  background: #28a745;
  color: white;
  border: none;
  cursor: pointer;
  transition: opacity 0.2s;
}

.borrow-btn:hover:not(:disabled) {
  opacity: 0.8;
}

.borrow-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.borrowing-stats {
  display: flex;
  gap: 20px;
  padding: 10px;
  background: #f8f9fa;
  border-radius: 4px;
  margin-bottom: 15px;
}

.overdue {
  color: #dc3545;
  font-weight: bold;
}

.borrowing-list h4 {
  margin: 10px 0;
}

.borrowing-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  margin-bottom: 8px;
}

.borrowing-info {
  display: flex;
  gap: 15px;
  align-items: center;
  flex-wrap: wrap;
}

.book-title {
  font-weight: bold;
  color: #333;
}

.user-name {
  color: #666;
}

.due-date {
  color: #666;
  font-size: 14px;
}

.days-left {
  font-size: 14px;
  padding: 2px 8px;
  border-radius: 12px;
  background: #28a745;
  color: white;
}

.days-left.overdue {
  background: #dc3545;
}

.return-btn {
  background: #ffc107;
  border: none;
  padding: 5px 15px;
  border-radius: 4px;
  cursor: pointer;
  transition: opacity 0.2s;
}

.return-btn:hover {
  opacity: 0.8;
}

.empty {
  color: #666;
  text-align: center;
  padding: 20px;
}
</style>