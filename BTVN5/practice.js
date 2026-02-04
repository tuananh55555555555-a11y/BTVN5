//Xây dựng menu cho phép người dùng nhập lại nhiều lần
let choice;
let books = ["Nhà giả kim", "Đắc Nhân Tâm", "Tuần làm việc 4 giờ"];

do {
    choice = Number(prompt(
        `
--- THƯ VIỆN KHOA HỌC ---

1. Xem danh sách
2. Nhập sách mới
3. Mượn sách (Xóa)
4. Sửa tên sách
5. Sắp xếp kệ
0. Thoát
`
    ));

    switch (choice) {
        case 1:
            console.log("=== Danh sách tên cuốn sách ===");
            for (let i = 0; i < books.length; i++) {
                console.log(`${i + 1}. ${books[i]}`);
            }
            break;

        case 2:
            const newBookName = prompt("Nhập tên sách bạn muốn thêm:");
            books.push(newBookName);
            alert(`Đã thêm sách "${newBookName}" vào thư viện.`);
            break;

        case 3:
            const bookToBorrow = prompt("Nhập tên sách bạn muốn mượn:");
            const indexBorrow = books.indexOf(bookToBorrow);

            if (indexBorrow !== -1) {
                books.splice(indexBorrow, 1);
                alert(`Bạn đã mượn sách "${bookToBorrow}".`);
            } else {
                alert(`Không có "${bookToBorrow}" trong kho.`);
            }
            break;

        case 4:
            const bookToUpdate = prompt("Nhập tên sách bạn muốn cập nhật:");
            const indexUpdate = books.indexOf(bookToUpdate);

            if (indexUpdate !== -1) {
                const newBook = prompt("Nhập tên sách mới:");
                books[indexUpdate] = newBook;
                alert(`Đã cập nhật "${bookToUpdate}" thành "${newBook}" thành công.`);
            } else {
                alert(`Không có "${bookToUpdate}" trong kho.`);
            }
            break;

        case 5:
            books.sort();
            console.log("=== Danh sách sau khi sắp xếp ===");
            console.log(books);
            break;

        case 0:
            alert("Cảm ơn bạn đã sử dụng dịch vụ của chúng tôi!");
            break;

        default:
            alert("Lựa chọn không hợp lệ!");
    }
} while (choice !== 0);
