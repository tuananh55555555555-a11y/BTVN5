let menus=[];
let count=0;
let bookNumber="";
let bookName="";
let string="";
let countLenght=0;

bookNumber = +prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?");
    for ( let i = 1 ; i <= bookNumber ; i++){
        bookName = prompt("Tên cuốn sách trả muộn");
        menus.push(bookName);
        string += bookName  + "\n";
        count++;
    }
    for (let j = 0 ; j <= menus.length-1 ; j++){
        if(menus[j].length > 20){
            countLenght++;
        }
    }
console.log(`
    Tổng số sách là : ${count}
                    ${string}
    số lượng sách có tên dài hơn 20 ký tự: ${countLenght}
    `);
