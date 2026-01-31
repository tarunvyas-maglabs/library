
class Library {
    constructor(){
        this.library = [];
    }

    addBook(book){
        this.library.push(book);
    }

    getLibrary(){
        return this.library;
    }
    deleteBook(bookId){
        const bookIndex = this.library.findIndex((book) => book.id === bookId);
        console.log(bookIndex);
        if(bookIndex !== -1){
            this.library.splice(bookIndex,1);
        }

    }
    toggleRead(bookId){
        const bookIndex = this.library.findIndex((book) => book.id === bookId);
        if(bookIndex !== -1){
            let book = this.library[bookIndex];
            book.read = (book.read === true) ? false : true;
        }
    }
}

let myLibrary = new Library();

const container = document.querySelector(".container");
const dialog = document.querySelector("dialog");

class Book{
    id = crypto.randomUUID();
    title;
    author;
    pages;
    read;
    constructor(title, author, pages, read){
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read === "true";
    }

    get id(){
        return this.id;
    }
    get title(){
        return this.title;
    }
    get author(){
        return this.author;
    }
    get pages(){
        return this.pages;
    }
    get read(){
        return this.read;
    }

    set read(value){
        this.read = value;
    }
}

function displayBooks(){
    container.innerHTML = "";
    for(let book of myLibrary.getLibrary()){
        let card = document.createElement("div");
        card.classList.add("card");
        let title = book.title;
        let author = book.author;
        let pages = book.pages;
        let read = book.read;
        const deleteButton = document.createElement("button");
        const readToggleButton = document.createElement("button");
        deleteButton.classList.add("delete-btn");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        readToggleButton.type = "button";
        readToggleButton.textContent = "Read";
        card.innerHTML = `
            <h2>${title}</h2>
            <h2>${author}</h2>
            <h2>${pages}</h2>
            <h2>${(read === true) ? "True" : "False"}</h2>
        `;
        deleteButton.addEventListener("click", ()=> {
            myLibrary.deleteBook(book.id);
            displayBooks();
        })
        readToggleButton.addEventListener("click", ()=> {
            myLibrary.toggleRead(book.id);
            displayBooks();
        })
        card.append(deleteButton, readToggleButton);
        container.appendChild(card);
    }
}

function clearForm() {
    let title = document.querySelector("#title");
    let author = document.querySelector("#author");
    let pages = document.querySelector("#pages");
    title.value = "";
    author.value = "";
    pages.value = "";

}

let addButton = document.querySelector(".add-btn");
addButton.addEventListener("click", ()=> {
    dialog.showModal();
})

const submit = document.querySelector("#submit");
submit.addEventListener("click", (event) => {
    event.preventDefault();
    let title = document.querySelector("#title").value;
    let author = document.querySelector("#author").value;
    let pages = document.querySelector("#pages").value;
    let read = document.querySelector("#read").value;
    let book = new Book(title,author,pages,read);
    myLibrary.addBook(book);
    clearForm();
    dialog.close();
    displayBooks();
})

myLibrary.addBook(new Book("The Hobbit", "J. R Tolkein", 600, "true"));
displayBooks();