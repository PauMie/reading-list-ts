<script setup lang="ts">
import { computed } from 'vue';
import { store } from '../store';
import { Status } from '../models/Status';

const savedBooks = computed(() => store.user.savedBooks);

const readBooks = computed(() => savedBooks.value.filter(book => book.status === Status.READ));
const toReadBooks = computed(() => savedBooks.value.filter(book => book.status === Status.TOREAD));
const droppedBooks = computed(() => savedBooks.value.filter(book => book.status === Status.DROPPED));
const currentlyReadingBooks = computed(() => savedBooks.value.filter(book => book.status === Status.CURRENTLYREADING));

const statusLabels = {
  [Status.READ]: 'Gelesen',
  [Status.TOREAD]: 'Zu lesen',
  [Status.DROPPED]: 'Abgebrochen',
  [Status.CURRENTLYREADING]: 'Wird gelesen'
};

function removeSavedBook(bookId: number) {
  for (let i = 1; i <= store.user.savedBooks.length; i++) {
    if(store.user.savedBooks[i-1].id === bookId)
      store.user.savedBooks.splice(
        i, 1
      )
  }
}
</script>

<template>
  <div>
    <div>
      <h3>{{ statusLabels[Status.READ] }}</h3>
      <ul>
        <li v-for="book in readBooks" :key="book.id" style="display: flex; align-items: center; gap: 0.5em;">
          {{ book.title }} von {{ book.author.firstname }} {{ book.author.lastname }}
          <button class="remove-btn" @click="removeSavedBook(book.id)" title="Aus SavedBooks entfernen">-</button>
        </li>
        <li v-if="readBooks.length === 0"><em>Keine Bücher</em></li>
      </ul>
    </div>
    <div>
      <h3>{{ statusLabels[Status.TOREAD] }}</h3>
      <ul>
        <li v-for="book in toReadBooks" :key="book.id" style="display: flex; align-items: center; gap: 0.5em;">
          {{ book.title }} von {{ book.author.firstname }} {{ book.author.lastname }}
          <button class="remove-btn" @click="removeSavedBook(book.id)" title="Aus SavedBooks entfernen">-</button>
        </li>
        <li v-if="toReadBooks.length === 0"><em>Keine Bücher</em></li>
      </ul>
    </div>
    <div>
      <h3>{{ statusLabels[Status.DROPPED] }}</h3>
      <ul>
        <li v-for="book in droppedBooks" :key="book.id" style="display: flex; align-items: center; gap: 0.5em;">
          {{ book.title }} von {{ book.author.firstname }} {{ book.author.lastname }}
          <button class="remove-btn" @click="removeSavedBook(book.id)" title="Aus SavedBooks entfernen">-</button>
        </li>
        <li v-if="droppedBooks.length === 0"><em>Keine Bücher</em></li>
      </ul>
    </div>
    <div>
      <h3>{{ statusLabels[Status.CURRENTLYREADING] }}</h3>
      <ul>
        <li v-for="book in currentlyReadingBooks" :key="book.id" style="display: flex; align-items: center; gap: 0.5em;">
          {{ book.title }} von {{ book.author.firstname }} {{ book.author.lastname }}
          <button class="remove-btn" @click="removeSavedBook(book.id)" title="Aus SavedBooks entfernen">-</button>
        </li>
        <li v-if="currentlyReadingBooks.length === 0"><em>Keine Bücher</em></li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.remove-btn {
  border: none;
  border-radius: 50%;
  background: #d32f2f;
  color: white;
  width: 1em;
  height: 1em;
  font-size: 0.6em;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
  position: relative;
  padding: 0;
  margin-left: 0.5em;
}
.remove-btn:hover {
  background: #b71c1c;
}
.remove-btn[title]:hover::after {
  content: attr(title);
  position: absolute;
  left: 50%;
  top: 120%;
  transform: translateX(-50%);
  background: #333;
  color: #fff;
  padding: 0.3em 0.7em;
  border-radius: 0.3em;
  white-space: nowrap;
  font-size: 0.9em;
  z-index: 10;
  pointer-events: none;
}
</style>