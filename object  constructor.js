
function book(title, author, year){
    this.title = title;
    this.author = author;
    this.year = year;
}
    let book1 =  new book(" The cater in the Rye","J.D.Saliger",1951);
    let book2 =  new book("To kill a Mockingbird ","Harper Lee", 1960);
    console.log(book1);
    console.log(book2);
    console.log(book1.title);
