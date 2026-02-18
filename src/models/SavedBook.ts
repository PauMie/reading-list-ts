import {Author} from "./Author.ts";
import type {Status} from "./Status.ts";

export class SavedBook{
    id: number;
    title: string;
    author: Author;
    genre: string[];
    dateAdded: Date;
    status: Status;

    constructor(id: number, title: string, author: Author, genre: string[], dateAdded: Date, status: Status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.genre = genre;
        this.dateAdded = dateAdded;
        this.status = status;
    }
}