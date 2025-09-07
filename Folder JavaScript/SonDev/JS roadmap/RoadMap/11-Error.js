// Throw, and Try...Catch...Finally

// Throw là một từ khóa được sử dụng để tạo ra một lỗi (exception) trong JavaScript. 
// Có thể sử dụng throw để ném một lỗi khi một tình huống ngoại lệ xảy ra trong code.

  function divide(a, b) {
    if (b === 0) {
        throw new Error("Divide by zero is not allowed.");
    }
    return a / b;
  }

// try...catch 
// là một cấu trúc để kiểm soát và xử lý lỗi. Bọc code có thể gây ra lỗi vào một khối try, 
// và sau đó, nếu lỗi xảy ra, có thể xử lý nó bằng cách sử dụng khối catch.
  try {
    loading = true;
    // Mã có thể gây ra lỗi
    const result = divide(10, 0);
    console.log(result);
  } catch (error) {
    // Xử lý lỗi ở đây
    console.error("An error occurred:", error.message);
  } finally {
    // Mã trong khối finally luôn được thực hiện
    console.log("This code always runs.");
    loading = false;
}

// finally 
// là một khối mã tùy chọn trong cấu trúc try...catch. 
// Mã trong khối finally sẽ luôn được thực hiện, dù có lỗi hay không.
// Thường được sử dụng khi cập nhật lại biến loading khi call api...