import { Author } from './Author';

export class Book {
    id: number;
    title: string;
    author: Author;
    genre: string[];

    constructor(id: number, title: string, author: Author, genre: string[]) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.genre = genre;
    }
}