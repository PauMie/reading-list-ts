export class Author {
    firstname: string;
    lastname: string;
    birthdate: Date;

    constructor(firstname: string, lastname: string, birthdate: Date) {
        this.firstname = firstname;
        this.lastname = lastname;
        this.birthdate = birthdate;
    }
}