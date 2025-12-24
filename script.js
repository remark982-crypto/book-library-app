const books = [
    { title: 'Война и мир', author: 'Лев Толстой', read: true, year: 1869 },
    { title: 'Преступление и наказание', author: 'Фёдор Достоевский', read: false, year: 1866 },
    { title: 'Мастер и Маргарита', author: 'Михаил Булгаков', read: false, year: 1967 },
    { title: 'Анна Каренина', author: 'Лев Толстой', read: false, year: 1877 },
    { title: 'Идиот', author: 'Фёдор Достоевский', read: true, year: 1869 },
    { title: 'Евгений Онегин', author: 'Александр Пушкин', read: false, year: 1833 },
];

let searchTerm = '';

function showNotification(message, type = 'info') {
    alert(message);
}

function renderBooks(bookArray = books) {
    const bookList = document.getElementById('bookList');
    bookList.innerHTML = '';
    
    bookArray.forEach(book => {
        const li = document.createElement('li');
        li.textContent = `${book.title} by ${book.author} (${book.year}) - ${book.read ? 'Прочитано' : 'Не прочитано'}`;
        bookList.appendChild(li);
    });
}

function addBookButton() {
    const newBookTitle = document.getElementById('newBookTitle').value.trim();
    const newBookAuthor = document.getElementById('newBookAuthor').value.trim();
    const newBookYear = document.getElementById('newBookYear').value.trim();
    const readStatusSelect = document.getElementById('read/noread');
    const readStatus = readStatusSelect.value; // Получаем значение select
    

    
    if (newBookTitle && newBookAuthor && newBookYear && readStatus) {
        const yearNumber = parseInt(newBookYear);
        
        if (isNaN(yearNumber)) {
            showNotification('Год должен быть числом');
            return;
        }
        const isRead = readStatus === 'read';
        
        books.push({ 
            title: newBookTitle, 
            author: newBookAuthor, 
            read: isRead,
            year: yearNumber
        });
        
        document.getElementById('newBookTitle').value = '';
        document.getElementById('newBookAuthor').value = '';
        document.getElementById('newBookYear').value = '';
        readStatusSelect.value = ''; 
        
        renderBooks();
        showNotification(`Книга "${newBookTitle}" добавлена!`);
        
    } else {
        showNotification('Пожалуйста, заполните все поля');
    }
}

function deleteBookButton(){

    const deleteBookTitle = document.getElementById('deleteBookTitle').value.trim();
    const bookIndex = books.findIndex(book => book.title === deleteBookTitle);
        books.splice(bookIndex, 1);
        renderBooks();
        showNotification(`Книга "${deleteBookTitle}" удалена!`);
 

}

function changeStatusButton(){
    const statusBookTitle = document.getElementById('changeStatusTitle').value.trim();
    const book = books.find(book => 
        book.title.toLowerCase() === statusBookTitle.toLowerCase()
    );
    if (!book) {
        showNotification(`Книга "${statusBookTitle}" не найдена`, 'danger');
        return;
    }
    
    book.read = !book.read;
    renderBooks();
    showNotification(`Статус книги "${statusBookTitle}" изменен!`);
}

function searchBook(){
    const searchBook = document.getElementById('searchBook').value.trim().toLowerCase();
    searchTerm = searchBook;
    renderBooks();
}

function filterBooksByReadStatus(isRead) {
    return books.filter(book => book.read === isRead);
}

document.getElementById('filterStatus').addEventListener('change', function() {
    const isRead = this.value === 'read';
    const filteredBooks = books.filter(book => book.read === isRead);
    renderBooks(filteredBooks);
});

function SaveToLocalStorage() {
    localStorage.setItem('books', JSON.stringify(books));
    alert('Книги сохранены!');
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('books');
        const savedBooks = JSON.parse(saved);
        books.splice(0, books.length, ...savedBooks);
        renderBooks();
}

document.addEventListener('DOMContentLoaded', function() {
    loadFromLocalStorage(); // Загружаем при старте
    
    document.getElementById('saveButton').addEventListener('click', function() {
        SaveToLocalStorage();
        renderBooks();
    });
});


const statusChange = document.getElementById('changeStatusButton');{
    statusChange.addEventListener('click', changeStatusButton);
    renderBooks();
}

const deleteBook = document.getElementById('deleteBookButton');{
    deleteBook.addEventListener('click', deleteBookButton);
    renderBooks();
}

document.addEventListener('DOMContentLoaded', () => {
  
    renderBooks();
    

    document.getElementById('loadBooksButton').addEventListener('click', () => {
        renderBooks();
    });
    

    const addButton = document.getElementById('addBookButton');
    if (addButton) {
        addButton.addEventListener('click', addBookButton);
        console.log('Обработчик добавлен на кнопку "Добавить книгу"');
    } else {
        console.error('Кнопка "addBookButton" не найдена!');
    }
    
    const bookForm = document.getElementById('bookForm');
    if (bookForm) {
        bookForm.addEventListener('submit', (e) => {
            e.preventDefault();
            addBookButton();
        });
    }
});

console.log('Скрипт загружен. Книг в массиве:', books.length);