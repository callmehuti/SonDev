// Bình thường
  // 1. Tìm giá trị lớn nhất và nhỏ nhất trong mảng
    // Input: [1, 2, 3, 2, 7, 5, 6, 10, 8, 0];
    // Output: [0. 10];
  // -----------------------------------

  // 2. Dựa trên một mảng số cho trước, tạo một mảng mới chỉ chứa các số chẵn.
    // Input: [1, 2, 3, 4, 7, 5, 6, 10, 8];
    // Output: [2, 4, 6, 10, 8];
  // -----------------------------------


  // 3. Đảo ngược thứ tự các phần tử trong một mảng mà không sử dụng phương thức đảo ngược reverse().
    // Input: [1, 2, 3];
    // Output: [3, 2, 1];
  // -----------------------------------

  // 4. Nối 2 mảng.
    // Input: [1, 2, 3], [4, 5, 6];
    // Output: [1, 2, 3, 4, 5, 6];
  // -----------------------------------
    
  // 5. Viết một hàm tính và trả về tổng của tất cả các phần tử trong một mảng số.
    // Input: [1, 2, 3, 4, 5];
    // Output: 15;
  // -----------------------------------

  // 6. Viết một hàm tính và trả về tổng các số lẻ các phần tử trong một mảng số.
    // Input: [1, 3, 6, 7, 8, 10, 11];
    // Output: 22;
  // -----------------------------------

  // 6. Viết một hàm tính và trả về tổng các số lẻ các phần tử trong một mảng số.
    // Input: [1, 3, 6, 7, 8, 10, 11];
    // Output: 22;
  // -----------------------------------

  // 7. Kiểm tra xem mảng có phải là một mảng tăng dần hay không
    // Input: [1, 2, 4, 5, 7, 8];
    // Output: true;
  // -----------------------------------

  // 8. Từ một mảng đối tượng có thuộc tính tên và tuổi, sắp xếp mảng dựa trên tuổi.
    // Input: [{name: 'Alice', age: 30}, {name: 'Bob', age: 25}, {name: 'Charlie', age: 35}]
    // Output: Sorted by age: [{name: 'Bob', age: 25}, {name: 'Alice', age: 30}, {name: 'Charlie', age: 35}]
  // -----------------------------------

  // 9. Viết các hàm để thực hiện tính tổng trong phạm vi cho trước.
    // Input: An array [1, 3, 5, 7, 9] and a range query for sum from index 1 to 3.
    // Output: Sum of elements from index 1 to 3: 15
  // -----------------------------------

  // 10. Tìm số lần xuất hiện của một giá trị cụ thể trong mảng:
    // Input: [2, 5, 2, 8, 2, 9, 2], findData = 2.
    // Output: 4
    
  // -----------------------------------

  // 11. Tìm số lần xuất hiện của một giá trị cụ thể trong mảng:
    // Input: [2, 5, 2, 8, 2, 9, 2], findData = 2.
    // Output: 4

  // Hơi khó

  // 12. Viết một hàm nhận vào hai mảng và trả về một mảng chứa phần giao của hai mảng
    // Input: [1, 2, 3, 4] and [3, 4, 5, 6]
    // Output: [3, 4]
  // -----------------------------------

  // 13. Viết một hàm để dịch chuyển các phần tử của một mảng sang phải đi tự một vị trí cụ thể
    // Input: [1, 2, 3, 4, 5], position 2
    // Output: [4, 5, 1, 2, 3];
  // -----------------------------------
  
  // 14. Viết một hàm để loại bỏ các giá trị trùng lặp từ một mảng, chỉ giữ lại các giá trị duy nhất.
    // Input: [1, 2, 3, 2, 7, 5, 6, 5, 8];
    // Output: [1, 2, 3, 7, 5, 6, 8];
  // -----------------------------------

  // 15. Viết một hàm trả về một mảng chưa các phần tử trùng lặp.
    // Input: [1, 2, 3, 2, 4, 5, 6, 5, 7];
    // Output: [2, 5];
  // -----------------------------------

  // 16. Viết một hàm để tìm dãy con tăng dài nhất trong một mảng.
    // Input: [10, 22, 9, 33, 21, 50, 41, 60, 80]
    // Output: [10, 22, 33, 50, 60, 80]
  //-------------------------------------

  // 17: Tìm số lần xuất hiện của mỗi phần tử và sắp xếp chúng theo thứ tự giảm dần
    // Input: [1, 2, 2, 3, 3, 3, 4]
    // Output: [{ element: 3, count: 3 }, { element: 2, count: 2 }, { element: 4, count: 1 }, { element: 1, count: 1 }]
  //-------------------------------------

  // 18. Chuyển đổi mảng số thành mảng chữ số tiếng Anh:
    // Input: [3, 1, 0, 9]
    // Output: ["three", "one", "zero", "nine"]
  //-------------------------------------

// Khó vcl
// 19. Nhận một mảng gồm giá với prices[i] là giá của cổ phiếu. 
// Bạn muốn tối đa hóa lợi nhuận của mình bằng cách chọn một ngày để mua một cổ phiếu và chọn một ngày khác trong tương lai để bán cổ phiếu đó.
// Trả về lợi nhuận tối đa bạn có thể đạt được từ giao dịch này. Nếu bạn không thể đạt được bất kỳ lợi nhuận nào, hãy trả về 0.
// Gợi ý. 
  // Sử dụng một biến lưu giá thấp nhất và một biến lưu lợi nhuận = 0. 
  // Khi giá của ngày đó còn thấp hơn giá thấp nhất thì cập nhật lại giá thấp nhất
  // Lấy giá ngày đó trừ đi giá thấp nhất nếu lợi nhuận còn cao hơn lợi nhuận thì cập nhật lại lợi nhuật

  // Input: prices = [7,1,5,3,6,4]
  // Output: 5
  // Explanation: Mua ở ngày 2 (price = 1) và bán ở ngày 5 (price = 6), lợi nhuận = 6-1 = 5.
  // Mua ở ngày 2 và bán ở ngày 1 là không được phép vì bạn phải mua trước khi bạn bán.

  // Input: prices = [7,6,4,3,1]
  // Output: 0
  // Explanation: Trường hợp này không có giao dịch nào nên lợi nhuận lớn nhát = 0.

//20. Cho một mảng số nums, Tìm một mảng phụ với tổng lớn nhất và trả về tổng đó.
// Gợi ý: Tạo một biến tổng = 0; một biến max, khi biến tổng còn lớn hơn max thì cập nhật lại max, khi tổng < 0 thì cập nhật lại sum = 0;
  // Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
  // Output: 6
  // Explanation: mảng phụ [4,-1,2,1] có tổng lớn nhất là 6.
 
  // Input: nums = [1]
  // Output: 1
  // Explanation: mảng phụ [1] có tổng lớn nhất 1.
  
  // Input: nums = [5,4,-1,7,8]
  // Output: 23
  // Explanation: mảng phụ [5,4,-1,7,8] có tổng lớn nhất 23.

  // Input: nums = [-2, 1]
  // Output: 1
  // Explanation: mảng phụ [1] có tổng lớn nhất 1.

  // Input: nums = [1, 2]
  // Output: 3
  // Explanation: mảng phụ [1, 2] có tổng lớn nhất 3.

  // Input: nums = [-2,-3,-1]
  // Output: -1
  // Explanation: mảng phụ [-1] có tổng lớn nhất -1.
