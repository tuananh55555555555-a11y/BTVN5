let booksId=[];
let booksName=[];
let booksCategory=[];
let inventoryQuantity=[];
let code;
let Name;
let type;
let member;
let count = 0;
let string="";
let minQuantity = inventoryQuantity[0];
let minIndex = 0;
let n = prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay? ");
for(let i = 0 ; i  < n ; i++){
    
    do{
        code = prompt("Nhập mã sách");
        if(!code || code.trim()==="" ){
            alert("Mã không được để trống");
            continue;
        }
        if(booksId.includes(code)){
            alert("Mã bị trùng vui lòng nhập lại");
            continue;
        }
        booksId.push(code);
        break;
        
    }while(true);
    do{
        Name = prompt("Nhập tên sách:");
        if(!Name || code.trim()===""){
            alert("Tên không được để trống");
            continue;
        }
        booksName.push(Name);
        break;
    }while(true);
    type = prompt("Nhập các thể loại (nhập một chuỗi, các thể loại cách nhau bởi dấu phẩy, ví dụ: Lập trình,JavaScript,Web)");
    booksCategory.push(type);
    do{
        member = +prompt("Nhập số lượng tồn kho");
        if(member < 0){
            alert("Nhập số lượng lớn hơn hoặc bằng 0");
            continue;
        }
        inventoryQuantity.push(member);
        break;
    }while(true);

}

for ( let  j = 0 ; j < booksCategory.length ; j++){
    if(booksCategory[j].includes("Lập trình")){
        count++;
    }
    if(booksCategory[j].includes("JavaScript") || booksCategory[j].includes("Web")){
        string += booksId[j] + " ";
    }
}

for(let x = 1 ; x < inventoryQuantity.length ; x++){
    if(inventoryQuantity[x] < minQuantity){
        minIndex = x;
        minQuantity = inventoryQuantity[x];
    }
}
console.log("loại sách có số lượng tồn kho thấp nhất là : ", booksCategory[minIndex]);
