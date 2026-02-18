<script setup lang="ts">
import {ref} from "vue";
import { Book } from '../models/Book';

const availableBooks = ref<Book[]>([])

// Beispiel-Bücher einzeln hinzufügen
availableBooks.value.push(new Book(
    1,
    'Der kleine Prinz',
    { firstname: 'Antoine', lastname: 'de Saint-Exupéry', birthdate: new Date('1900-06-29') },
    ['Märchen', 'Philosophie']
));
availableBooks.value.push(new Book(
    2,
    '1984',
    { firstname: 'George', lastname: 'Orwell', birthdate: new Date('1903-06-25') },
    ['Dystopie', 'Science Fiction']
));
availableBooks.value.push(new Book(
    3,
    'Faust',
    { firstname: 'Johann Wolfgang', lastname: 'von Goethe', birthdate: new Date('1749-08-28') },
    ['Drama', 'Klassik']
));
availableBooks.value.push(new Book(
    4,
    'Die Verwandlung',
    { firstname: 'Franz', lastname: 'Kafka', birthdate: new Date('1883-07-03') },
    ['Novelle', 'Expressionismus']
));
availableBooks.value.push(new Book(
    5,
    'Momo',
    { firstname: 'Michael', lastname: 'Ende', birthdate: new Date('1929-11-12') },
    ['Fantasy', 'Kinderbuch']
));
availableBooks.value.push(new Book(
    6,
    'Der Prozess',
    { firstname: 'Franz', lastname: 'Kafka', birthdate: new Date('1883-07-03') },
    ['Roman', 'Moderne']
));
availableBooks.value.push(new Book(
    7,
    'Effi Briest',
    { firstname: 'Theodor', lastname: 'Fontane', birthdate: new Date('1819-12-30') },
    ['Roman', 'Realismus']
));
availableBooks.value.push(new Book(
    8,
    'Die Blechtrommel',
    { firstname: 'Günter', lastname: 'Grass', birthdate: new Date('1927-10-16') },
    ['Roman', 'Nachkriegsliteratur']
));
availableBooks.value.push(new Book(
    9,
    'Der Steppenwolf',
    { firstname: 'Hermann', lastname: 'Hesse', birthdate: new Date('1877-07-02') },
    ['Roman', 'Moderne']
));
availableBooks.value.push(new Book(
    10,
    'Der Vorleser',
    { firstname: 'Bernhard', lastname: 'Schlink', birthdate: new Date('1944-07-06') },
    ['Roman', 'Gegenwartsliteratur']
));
availableBooks.value.push(new Book(
    11,
    'Die Physiker',
    { firstname: 'Friedrich', lastname: 'Dürrenmatt', birthdate: new Date('1921-01-05') },
    ['Drama', 'Satire']
));
availableBooks.value.push(new Book(
    12,
    'Der Schimmelreiter',
    { firstname: 'Theodor', lastname: 'Storm', birthdate: new Date('1817-09-14') },
    ['Novelle', 'Realismus']
));
availableBooks.value.push(new Book(
    13,
    'Homo Faber',
    { firstname: 'Max', lastname: 'Frisch', birthdate: new Date('1911-05-15') },
    ['Roman', 'Moderne']
));
availableBooks.value.push(new Book(
    14,
    'Die Leiden des jungen Werther',
    { firstname: 'Johann Wolfgang', lastname: 'von Goethe', birthdate: new Date('1749-08-28') },
    ['Roman', 'Sturm und Drang']
));

</script>

<template>
<ul>
  <li v-for="book in availableBooks" :key="book.title">{{ book.title }}</li>
</ul>
</template>

<style scoped>

</style>