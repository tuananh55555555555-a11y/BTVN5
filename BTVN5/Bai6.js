let readerCardIds =[];
let readerNames=[];
let borrowedBookCodes =[];
let ovverdueDays=[];
let userId;
let n;
let userName;
let code;
let string="";
let day;
let count=0;
let stringTv;
let countDay=0;
do{
    n = +prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?");
    if(n <= 0){
        alert("Nhập số dương");
        continue
    }
    break;
    
}while(true);

for(let i = 0 ; i < n ; i++){
    do {
        userId = prompt("mảng lưu mã thẻ bạn đọc (duy nhất, ví dụ: TV001, TV002,…)");
        if(readerCardIds.includes(userId)){
            alert("Mã thẻ bị trùng");
            continue;
        }
        readerCardIds.push(userId);
        break;

    } while (true);

    do{
        userName = prompt("Nhập tên bạn đọc");
        if(!userName || userName.trim()===""){
            alert("Không để trống");
            continue;
        }
        readerNames.push(userName);
        break;
    }while(true);
    code = prompt("Nhập chuỗi các mã sách đang mượn");
    if(string===""){
        string += code 
    }else{
        string += "," + code;
    }
    borrowedBookCodes.push(string);

    do {
        day = prompt("Nhập số ngày quá hạn")
        if(day < 0){
            alert("Số ngày nguyên , lớn hơn hoặc bằng 0");
            continue;
        }
        ovverdueDays.push(day);
        break;
    } while (true);
}

for(let j = 0 ; j < ovverdueDays.length ; j++){
    if(ovverdueDays[j] >= 10){
        count++;
    }
}
console.log(`Tổng số bạn đọc quá hạn >= 10 ngày : ${count} người`);
for(let x=0 ; x < borrowedBookCodes.length; x++){
    if(borrowedBookCodes[x].includes("JS")|| borrowedBookCodes[x].includes("PYT")){
        stringTv += readerNames[x] + ",";
    }
}
console.log(`Các bạn đọc đang mượn sách JS và PTY : ${stringTv}`);

let maxOverDay = ovverdueDays[0];
let  maxReader = readerNames[0];

for(let a = 0 ; a < ovverdueDays.length ; a++){
    if(ovverdueDays[a]>maxOverDay){
        maxOverDay = ovverdueDays[a];
        maxReader = readerNames[a];
    }
}
console.log(`Bạn đọc có số ngày quá hạn cao nhất: ${maxReader} (${maxOverDay} ngày)`);

for(let y = 0 ; y < ovverdueDays.length ; y++){
    if(ovverdueDays[y] >= 7){
        count++;
    }
}

if(count >= 5){
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}else if(count >= 1 && count <= 4){
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
}else{
    console.log("Tình hình trả sách hôm nay khá tốt!");
    
}