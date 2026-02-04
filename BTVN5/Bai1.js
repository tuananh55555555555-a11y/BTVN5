let menu = [];
let bookNumber = Number(prompt("Bạn muốn trả bao nhiêu cuốn sách"));

for (let i = 1; i <= bookNumber; i++) {
    let bookName = prompt(`Mời nhập tên sách thứ ${i}:`);
    menu.push(bookName);
}

console.log(`Tổng số sách là: ${menu.length}`);
console.log(menu.join(" "));
