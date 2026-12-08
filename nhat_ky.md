# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `80d9f59` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` trong `src/filters.js`; 3 test phần A qua; thử `' Done '` ra T3, `' ACTIVE '` coi chuỗi/giá trị `done` khác true là đang làm, status null trả mảng mới |
| 2 | B | `bb94213` | Hỏi trước (Manual) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm thân hàm `countOverdueByAssignee` trong `src/report.js`; 2 test phần B qua; thử ngày đúng hôm nay không quá hạn, assignee rỗng thành 'Chưa giao', `new Date('bad')` ném `Thời điểm không hợp lệ` |
| 3 | C | `7f2f1cc` | Hỏi trước (Manual) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân hàm `renameTask` trong `src/tasks.js`; 3 test phần C qua; thử tiêu đề 60 ký tự và 61 ký tự, chuỗi rỗng, mã T9, danh sách gốc và trường khác giữ nguyên |
| - | D | `8f938e1` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Tự viết trong `src/tabs.js`; 2 test phần D qua và toàn bộ 14 test qua; thử `' ACTIVE '` chọn Đang làm, giá trị khác chọn Tất cả, dữ liệu `done:'false'` không tính đã xong |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Trong thư mục todo-sprint, thực hiện đúng quy tắc Phần A và chỉ sửa tệp src/filters.js. Hàm filterByStatus(tasks, status) trả các việc theo status: 'all' là mọi việc, 'active' là việc chưa xong, 'done' là việc đã xong. status bỏ khoảng trắng hai đầu và không phân biệt chữ hoa chữ thường. Giá trị khác ba giá trị trên, kể cả không truyền, null, số, thì lấy mọi việc và không báo lỗi. Luôn trả một mảng mới, giữ thứ tự. Quy ước chung: đã xong khi và chỉ khi done === true; mọi giá trị khác là chưa xong. Không thay đổi danh sách hay việc truyền vào. Chỉ thay src/filters.js, không sửa test hay tệp khác, không cài package, rồi chạy git diff và npm test nhưng không commit.

### Lượt 2
Trong thư mục todo-sprint, thực hiện đúng quy tắc Phần B và chỉ sửa tệp src/report.js. Hàm countOverdueByAssignee(tasks, now) trả đối tượng đếm việc quá hạn theo người phụ trách tại thời điểm now; đã xong chỉ đúng khi done === true. Việc quá hạn là chưa xong, có due dạng YYYY-MM-DD và due trước ngày địa phương của now; việc có hạn đúng hôm nay không tính. due null, chuỗi rỗng hoặc thiếu không tính. assignee bỏ khoảng trắng hai đầu, rỗng hoặc thiếu thì dùng 'Chưa giao'. now không phải Date hợp lệ thì ném Error với đúng thông báo 'Thời điểm không hợp lệ'. Không đổi danh sách hoặc việc truyền vào. Chỉ thay src/report.js, không sửa test hay tệp khác, không cài package, rồi chạy git diff và npm test nhưng không commit.

### Lượt 3
Trong thư mục todo-sprint, thực hiện đúng quy tắc Phần C và chỉ sửa tệp src/tasks.js. Hàm renameTask(list, id, newTitle) trả danh sách mới; chỉ việc có mã id có title là newTitle đã bỏ khoảng trắng hai đầu, các trường khác và các việc khác giữ nguyên. Nếu newTitle không phải chuỗi hoặc rỗng sau trim thì ném Error với đúng thông báo 'Tiêu đề phải là chuỗi khác rỗng'. Nếu dài hơn 60 ký tự sau trim thì ném 'Tiêu đề tối đa 60 ký tự'. Nếu không có việc mã id thì ném 'Không có việc ' cộng mã id, ví dụ 'Không có việc T9'. Danh sách gốc không đổi. Chỉ thay src/tasks.js, không sửa test hay tệp khác, không cài package, rồi chạy git diff và npm test nhưng không commit.
