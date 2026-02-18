import type {SavedBook} from "./SavedBook.ts";

export class User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    savedBooks: SavedBook[];
    dateAdded: Date;

    constructor(
        id: number,
        firstName: string,
        lastName: string,
        email: string,
        savedBooks: SavedBook[],
        dateAdded: Date
    ) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.savedBooks = savedBooks;
        this.dateAdded = dateAdded;
    }
}