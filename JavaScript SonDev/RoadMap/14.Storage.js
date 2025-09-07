/*
localStorage, sessionStorage và cookie
 
là ba lựa chọn lưu trữ web khác nhau trong JavaScript. 
Khác biệt lớn nhất là nơi mà chúng lưu trữ và có được gửi đi cùng request và thời gian tồn tại của chúng là bao lâu.

localStorage: thuộc web storage API được cung cấp bởi browser, SSD
- Hầu như tất cả các trình duyệt đều hỗ trợ chức năng này.
- Dữ liệu được lưu vĩnh viễn trên trình duyệt kể cả sau khi trình duyệt được đóng. Trừ khi người dùng xóa cache hoặc cài lại trình duyệt. Thích hợp để lưu trữ dữ liệu lâu dài cần tồn tại qua các phiên trình duyệt.
- Có thể truy cập qua các tab và cửa sổ trong cùng một tên miền.
- LocalStorage bao gồm key và value ở local browser.

- Một số ví dụ dùng localStorage như một số user preferences: ngôn ngữ, theme, danh mục sản phẩm được chọn...
- LocalStorage không bảo mật. 
  + Có thể dễ dàng lưu dữ liệu, lấy dữ liệu và chỉnh sửa dữ liệu từ LocalStorage.

  + Không nên lưu trữ những thông tin nhạy cảm như token, password, username, email của người dùng vào localStorage.
- LocalStorage chỉ lưu đơn thuần một String. Các kiểu dữ liệu phức tạp đều không phù hợp để lưu trong LocalStorage. Dung lương lưu thường là khoảng 5 MB.
- Sử dụng:
  + window.localStorage.setItem('name', 'value'); // tạo localstorage
  + window.localStorage.getItem('name'); // lấy localstorage
  + window.localStorage.clear(); //xóa tất cả
  + window.localStorage.removeItem('name'); xóa phần tử name

sessionStorage: thuộc web storage API được cung cấp bởi browser, RAM
- Tương tự localStorage
- Dung lương lưu thường là khoảng 10 MB. 
- Giới hạn truy cập chỉ đến tab hoặc cửa sổ hiện tại.
- Dữ liệu được xóa khi phiên trang kết thúc(đóng tab hoặc đóng browser). Thích hợp cho việc lưu trữ tạm thời cần chỉ tồn tại trong suốt một phiên trang.
- Sử dụng
  + window.sessionStorage.setItem('name', 'value'); // tạo localstorage
  + window.sessionStorage.getItem('name'); // lấy localstorage
  + window.sessionStorage.clear(); //xóa tất cả
  + window.sessionStorage.removeItem('name'); xóa phần tử name

cookie:
- Cookies có thể có thời gian hết hạn và tồn tại qua các phiên trình duyệt trừ khi bị xóa hoặc hết hạn.
- Giới hạn khoảng 4 KB mỗi cookie và một tên miền chỉ có thể lưu trữ một số lượng cookie nhất định.
- Có thể truy cập qua các tab và cửa sổ trong cùng một tên miền.
- Hỗ trợ lưu nhiều loại dữ liệu bao gồm chuỗi, số và ngày.
- Đối với localStorage và sessionStorage chỉ access được trên browser client. 
- Đối với cookies thì có thể access được ở browser client và cả phía server. 
  + khi tạo một http request thì cookies của browser sẽ được đính vào vào header Cookie, từ đó phía server có thể giải mã header này và get được data cookie.
- Sử dụng 
  Tạo: document.cookie = "token=token; expires=Thu, 18 Dec 2013 12:00:00 UTC; path=/"
  Đọc const allCookies = document.cookie;
  Xóa: có thể đặt thời gian hết hạn của cookie ở quá khứ để làm cho nó không còn hiệu lực. 
  
  document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";

HttpOnly Cookies
- Cả localStorage, sessionStorage và cookie đều có thể được đọc bởi JS => Không bảo mật
- HttpOnly Cookies là một biến thể của cookies thông thường, có thể chặn đọc từ JS
- Sử dụng: 
  document.cookie = "token=token; expires=Thu, 01 Jan 2023 00:00:00 UTC; path=/; secure; HttpOnly";
  secure: Chỉ cho phép cookie được gửi qua HTTPS để bảo vệ khỏi tấn công trung gian.
  HttpOnly: Ngăn chặn truy cập từ JavaScript và giúp bảo vệ chúng khỏi các tấn công XSS.

- Đọc: HttpOnly Cookies không thể được truy cập trực tiếp từ JavaScript. Không thể đọc giá trị của chúng trực tiếp từ document.cookie. Thay vào đó, server sẽ cần gửi giá trị của cookie qua một header HTTP khi trả về response.
- Xóa Thay vào đó có thể đặt thời gian hết hạn của cookie để làm cho nó không còn hiệu lực.
  document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; secure; HttpOnly";
*/