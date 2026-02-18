<script setup lang="ts">
import {ref} from "vue";
import { Book } from '../models/Book';
import { Author } from '../models/Author';

const availableBooks = ref<Book[]>([
    new Book(1, 'Der kleine Prinz', new Author('Antoine', 'de Saint-Exupéry', new Date('1900-06-29')), ['Märchen', 'Philosophie']),
    new Book(2, '1984', new Author('George', 'Orwell', new Date('1903-06-25')), ['Dystopie', 'Science Fiction']),
    new Book(3, 'Faust', new Author('Johann Wolfgang', 'von Goethe', new Date('1749-08-28')), ['Drama', 'Klassik']),
    new Book(4, 'Die Verwandlung', new Author('Franz', 'Kafka', new Date('1883-07-03')), ['Novelle', 'Expressionismus']),
    new Book(5, 'Momo', new Author('Michael', 'Ende', new Date('1929-11-12')), ['Fantasy', 'Kinderbuch']),
    new Book(6, 'Der Prozess', new Author('Franz', 'Kafka', new Date('1883-07-03')), ['Roman', 'Moderne']),
    new Book(7, 'Effi Briest', new Author('Theodor', 'Fontane', new Date('1819-12-30')), ['Roman', 'Realismus']),
    new Book(8, 'Die Blechtrommel', new Author('Günter', 'Grass', new Date('1927-10-16')), ['Roman', 'Nachkriegsliteratur']),
    new Book(9, 'Der Steppenwolf', new Author('Hermann', 'Hesse', new Date('1877-07-02')), ['Roman', 'Moderne']),
    new Book(10, 'Der Vorleser', new Author('Bernhard', 'Schlink', new Date('1944-07-06')), ['Roman', 'Gegenwartsliteratur']),
    new Book(11, 'Die Physiker', new Author('Friedrich', 'Dürrenmatt', new Date('1921-01-05')), ['Drama', 'Satire']),
    new Book(12, 'Der Schimmelreiter', new Author('Theodor', 'Storm', new Date('1817-09-14')), ['Novelle', 'Realismus']),
    new Book(13, 'Homo Faber', new Author('Max', 'Frisch', new Date('1911-05-15')), ['Roman', 'Moderne']),
    new Book(14, 'Die Leiden des jungen Werther', new Author('Johann Wolfgang', 'von Goethe', new Date('1749-08-28')), ['Roman', 'Sturm und Drang'])
]);

</script>

<template>
<ul>
  <li v-for="book in availableBooks" :key="book.id">{{ book.title }}</li>
</ul>
</template>

<style scoped>

</style>