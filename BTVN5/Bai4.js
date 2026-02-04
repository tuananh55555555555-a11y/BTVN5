let booksId = [];
let booksName = [];
let bookStatus = [];
let code;
let stats;
let Name;
let choice;
let textStats;
let countFix = 0;
let countDelete = 0;
let n;
 n = +prompt("có bao nhiêu cuốn cần kiểm tra tình trạng hôm nay ?");
for (let i = 0; i < n; i++) {
    code = prompt("Nhập mã sách:");
    while (!code) {
        alert("KHÔNG ĐƯỢC ĐỂ TRỐNG");
        code = prompt("Nhập mã sách:");
    }
    booksId.push(code);
    Name = prompt("Nhập tên sách:");
    while (!Name) {
        alert("KHÔNG ĐƯỢC ĐỂ TRỐNG");
        Name = prompt("Nhập tên sách:");
    }
    booksName.push(Name);
    
    stats = +prompt("Nhập tình trạng ban đầu (chọn số 1–3):1 → Hỏng nhẹ / 2 → Hỏng nặng /3 → Cần sửa gấp");
    switch (stats) {
        case 1:
            textStats = "Hỏng nhẹ";
            break;
        case 2:
            textStats = "Hỏng nặng";
            break;
        case 3:
            textStats = "Cần sửa gấp";
            break;
        default:
            break;
    }
    bookStatus.push(textStats);
}
console.log(`Danh sáh hiện tại (${n} cuốn):`);

for (let j = 0; j < n; j++) {
    console.log(`${j + 1}. ${booksId[j]} - ${booksName[j]} - ${bookStatus[j]}  `);
}

do {
    choice = +prompt(`
        Bạn muốn lựa chọn gì :
        1: Sửa tình trạng một cuốn sách
        2: Loại bỏ (xóa) một cuốn sách khỏi danh sách
        0: Kết thúc và in báo cáo cuối
        `)
    switch (choice) {
        case 1:
            let searchBooksIdFix;
            let booksIdFix;
            let choiceStatus;
            let textchoiceStatus;
            do {
                booksIdFix = prompt("Nhập mã cần sửa:");
                searchBooksIdFix = booksId.indexOf(booksIdFix);
                if (searchBooksIdFix !== -1) {
                    alert("Đã tìm thấy mã , ấn ok để đến phần cập nhật tình trạng mới.");

                    choiceStatus = +prompt(`Nếu tìm thấy → cho phép chọn tình trạng mới (1–5): 1: Hỏng nhẹ 2: Hỏng nặng 3: Cần sửa gấp 4: Đã sửa xong 5: Loại bỏ`);
                    switch (choiceStatus) {
                        case 1:
                            textchoiceStatus = "Hỏng nhẹ";
                            break;
                        case 2:
                            textchoiceStatus = "Hỏng nặng";
                            break;
                        case 3:
                            textchoiceStatus = "Cần sửa gấp";
                            break;
                        case 4:
                            textchoiceStatus = "Đã sửa";
                            break;
                        case 5:
                            textchoiceStatus = "Loại bỏ";
                            break;

                        default:
                            break;
                    }
                    bookStatus[searchBooksIdFix] = textchoiceStatus;
                    alert("Đã sửa thành công");
                    countFix++;
                    n--;
                    console.log(`Danh sách sau khi sửa :`);
                    for (let j = 0; j < n; j++) {
                        console.log(`${j + 1}. ${booksId[j]} - ${booksName[j]} - ${bookStatus[j]}  `);
                    }
                    break;
                } else {
                    alert("Mã sách không hợp lệ vui lòng nhập lại");

                }
            } while (true);
            break;
        case 2:
            let booksIdDelete;
            let searchBooksIdDelete;
            do {
                booksIdDelete = prompt("Nhập mã cần xóa:");
                foundIndex = -1;
                for (let x = 0; x < n; x++) {
                    if (booksId[x] === booksIdDelete) {
                        foundIndex = x;
                        break;
                    }
                }
                if (foundIndex !== -1) {

                alert("Đã tìm thấy mã , ấn ok để xóa phần tử");
                    booksId.splice(foundIndex, 1);
                    booksName.splice(foundIndex, 1);
                    bookStatus.splice(foundIndex, 1);
                alert("Đã xóa thành công");
                    countDelete++;
                    n--;
                    console.log(`Danh sách sau khi xóa :`);
                    for (let j = 0; j < n; j++) {
                        console.log(`${j + 1}. ${booksId[j]} - ${booksName[j]} - ${bookStatus[j]}  `);
                    }
                    break;
                } else {
                    alert("Mã sách không hợp lệ vui lòng nhập lại");
                }
            } while (true);


        case 0:
                console.log(`Tổng số sách còn lại ${n}`);
                console.log(`Số sách đã sửa xong ${countFix}`);
                console.log(`Số sách đã Loại bỏ ${countDelete}`);
            break;

        default:
            break;
    }
} while (choice !== 0);