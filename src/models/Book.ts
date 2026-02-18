

export class Book {
    id: number;
    title: string;
    author: { firstname: string, lastname: string, birthdate: Date};
    genre: string[];

    constructor(id: number, title: string, author: Object, genre: string[]) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.genre = genre;
    }
}