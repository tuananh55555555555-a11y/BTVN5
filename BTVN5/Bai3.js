let count=0;
let booksId=[];
let booksName=[];
let inventoryQuantity=[];
let code;
let Member;
let Name;
let number;
let string="";
        number= +prompt("Có bao nhiêu sách cần kiểm tra bổ sung hôm nay ?");

for(let i = 0 ; i < number ; i++){
    code=prompt("Nhập mã sách:");
        while(!code){
            alert("KHÔNG ĐƯỢC ĐỂ TRỐNG");
             code=prompt("Nhập mã sách:");
        }
        booksId.push(code)
        Name=prompt("Nhập tên sách:");
        while(!Name){
            alert("KHÔNG ĐƯỢC ĐỂ TRỐNG");
            Name=prompt("Nhập tên sách:");
        }
        booksName.push(Name);
        Member=+prompt("Nhập số lượng tồn kho hiện tại :");
        while(Member < 0){
            alert("(số nguyên ≥ 0)");
              Member=prompt("Nhập số lượng tồn kho hiện tại :");
        }
       inventoryQuantity.push(Member);
}
for (let j = 0 ; j < number ; j++){
    console.log(`${j+1}. Mã:${booksId[j]} - Tên:${booksName[j]} - Còn ${inventoryQuantity[j]} bản `);

    if(inventoryQuantity[j] === 0){
        string += booksId[j]+ " ";
        
    }else if(inventoryQuantity[j] <= 5){
        count++;
    }
}

console.log(`Số sách tồn kho <= 5 bản : ${count} loại`);
console.log("Các mã sách đã hết hàng (0 bản):" , string );

