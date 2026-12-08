# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `80d9f59` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` trong `src/filters.js`; 3 test phần A qua; thử `' Done '` ra T3, `' ACTIVE '` coi chuỗi/giá trị `done` khác true là đang làm, status null trả mảng mới |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Trong thư mục todo-sprint, thực hiện đúng quy tắc Phần A và chỉ sửa tệp src/filters.js. Hàm filterByStatus(tasks, status) trả các việc theo status: 'all' là mọi việc, 'active' là việc chưa xong, 'done' là việc đã xong. status bỏ khoảng trắng hai đầu và không phân biệt chữ hoa chữ thường. Giá trị khác ba giá trị trên, kể cả không truyền, null, số, thì lấy mọi việc và không báo lỗi. Luôn trả một mảng mới, giữ thứ tự. Quy ước chung: đã xong khi và chỉ khi done === true; mọi giá trị khác là chưa xong. Không thay đổi danh sách hay việc truyền vào. Chỉ thay src/filters.js, không sửa test hay tệp khác, không cài package, rồi chạy git diff và npm test nhưng không commit.
