const LibraryService = require("./libraryservise");
const UserService = require("./user.servise");

const library = new LibraryService();
const userService = new UserService();

library.addbook("queen", "Petzia", true);
library.addbook("past day", "classics", false);
library.addbook("little prince", "adventure", true);

// הדפסת כל הספרים
console.log("all book:");
library.getallbooks().forEach((book) => console.log(book.getDescription()));
userService.adduserbyid(1, "sara", "classics", true);
console.log(userService.getallusers);
