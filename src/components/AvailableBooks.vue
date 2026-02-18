<script setup lang="ts">
import { store } from '../store';
import { Status } from '../models/Status';
import { SavedBook } from '../models/SavedBook';
import { Author } from '../models/Author';

const availableBooks = store.availableBooks;

function addToSavedBooks(book: any) {
    store.user.savedBooks.push(
      new SavedBook(
        book.id,
        book.title,
        new Author(book.author.firstname, book.author.lastname, book.author.birthdate),
        book.genre,
        new Date(),
        Status.TOREAD
      )
    );
}
</script>

<template>
<ul class="book-list">
  <li v-for="book in availableBooks" :key="book.id" class="book-list-item">
    {{ book.title }}
    <button class="add-btn" @click="addToSavedBooks(book)" title="Zur Leseliste hinzufügen (Status: Zu lesen)">+</button>
  </li>
</ul>
</template>

<style scoped>
:root {
  font-size: 120%;
}
.book-list {
  list-style: none;
  padding-left: 1.2em;
}
.book-list-item {
  display: flex;
  align-items: center;
  gap: 0.5em;
  position: relative;
}
.book-list-item::before {
  content: '\2022';
  color: #333;
  font-size: 1.2em;
  display: inline-block;
  width: 1em;
  margin-left: -1.2em;
  margin-right: 0.3em;
  position: relative;
  top: 0.05em;
}
.book-list-item > .add-btn {
  margin-left: 0.5em;
  vertical-align: middle;
}
.add-btn {
  border: none;
  border-radius: 50%;
  background: orange;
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
}
.add-btn:hover {
  background: darkorange;
}
.add-btn[title]:hover::after {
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