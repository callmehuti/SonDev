// 1. Định nghĩa: DOM viết tắt của Document Object Model, sd để truy xuất các tài liệu dạng html hoặc xml
// DOM đại diện cho tài liệu như là một cây cấu trúc dữ liệu

// 2. HTML methods
// Phương thức HTML DOM là các action mà chúng ta có thể thao tác. 
// Các thuộc tính HTML DOM là giá trị mà bạn có thể đặt hoặc thay đổi.
// Trong DOM, tất cả các phần tử HTML được định nghĩa dưới dạng các đối tượng.

/*
vd
<html> 
  <body>

  <div id="demo">
    <p>Hello!</p>
  </div>

  <div id="demo">
    <p>Hello!</p>
  </div>

  <script>
  document.getElementById("demo").innerHTML += "<p>Hello World!</p>"; // thay đổi nội dung trong thẻ p
  </script>

  </body>
</html>

*/

// 3. DOM document
//'document' là đối tượng đại diện cho trang web của bạn.
// Nếu muốn truy cập bất kỳ phần tử nào trong một trang HTML, chúng ta có thể bắt đầu bằng cách truy cập đối tượng document.
/*
  - Tìm kiếm phần tử html
    const element = document.getElementById(id) // tìm kiếm pt theo id => trả về object
    const elements = document.getElementsByClassName(name) // tìm kiếm pt theo tên lớp => trả về mảng
    const elements document.getElementsByTagName('div') // tìm kiếm phần tử theo tag name div,p.... => trả về mảng
    
    <input type='text' name='username' placeholder='Enter your username'>
    const elements = document.getElementsByName('username) // tìm kiếm ptu theo tên => trả về mảng

    <div id='exampleContainer'>
        <p class='highlight'>This is a paragraph with class 'highlight'.</p>
    </div>
    const element = document.querySelector('#exampleContainer .highlight'); 
    // tìm kiếm pt đầu tiên trong phần tử với id = 'exampleContainer' với className = 'highlight'.

    <ul id='fruitList'>
        <li class='fruit'>Apple</li>
        <li class='fruit'>Banana</li>
        <li class='fruit'>Orange</li>
    </ul>
    const elements = document.querySelectorAll('#fruitList .fruit');
    tìm tất cả các phần tử với className='fruit' bên trong ptu có id='fruitList'

    <p class='intro'>1</p>
    <p class='intro'>2</p>
    <p class='intro'>3</p>
    <p class='intro'>4</p>
    const allIntro = document.querySelectorAll('p.intro');

  - Thay đổi phần tử html
    const myElement = document.getElementById('myElement');
    myElement.innerHTML = '<p>Thay đổi</p>' // thay đổi nội dung bên trong của một phần tử HTML có id là myElement
    
    <img id='myImage' src='hinh1.gif'> // src attribute

    const myImage = document.getElementById('myImage');
    myImage.setAttribute('src', 'hinh2.gif') // thay đổi giá trị của một thuộc tính của một phần tử HTML id là myElement
    hoặc myImage.src = 'hinh2.gif';
    
    myElement.style.width = '100px' // thay đổi style của phần tử HTML id là myElement
    myElement.style.marginTop = '10px';

  - Tạo và xóa phần tử html
    //Tạo phần tử createElement
    const newParagraph = document.createElement('p'); //Tạo phần tử p
    newParagraph.innerHTML = 'This is a new paragraph'.
    document.body.appendChild(newParagraph);
    
    const parent = document.getElementById('parent') //Tạo phần tử p
    parent.appendChild(newParagraph) === parent.innerHtml += newParagraph;

    <body>
      <div id='parent'>
        <p>This is a new paragraph</p>
        <p>This is a new paragraph</p>
      </div>
      <p>This is a new paragraph</p>
    </body>

    // Xóa phần tử removeChild
    <div id='parent'>
      <p id='elementToRemove'>This is a new paragraph</p>
    </div>
    const parentToRemove = document.getElementById("parent");
    if (parentToRemove) {
      document.removeChild(parentToRemove);
    }

    // Thêm phần tử appendChild
    document.body.appendChild(newParagraph); thêm 1 phần tử vào body

    <div id='parent'>
      <p id='oldParagraph'>This is a old paragraph</p>
    </div>

    // Thay thế phần tử replaceChild
      const parentNode = document.getElementById("parent");

      const newElement = document.createElement("p");
      newElement.innerHTML = "This is a new paragraph.";

      const oldElement = document.getElementById("oldParagraph");

      parentNode.replaceChild(newElement, oldElement) === parentNode.innerHTML = newElement;
    
    Thêm event cho các phần tử
    document.getElementById(id).onclick = function() {
      // xử lý
    }

    Tìm kiếm HTML Objects
    document.body trả về pt body
    document.head trả về pt head
    document.title trả về pt title
    document.forms trả về tất cả pt form 
    document.images trả về tất cả pt img
    document.URL trả về url hiện tại
    document.links trả về tất cả thẻ a có href attribute
    ....

    DOM form

    <form id='frm1' >
      First name: <input type='text' name='fname' value='Donald'><br>
      Last name: <input type='text' name='lname' value='Duck'><br><br>
      <input type='submit' value='Submit'>
    </form> 

    <form class='frm1'>
      First name: <input type='text' name='fname' value='Donald'><br>
      Last name: <input type='text' name='lname' value='Duck'><br><br>
      <input type='submit' value='Submit'>
    </form> 

    const forms = document.forms // tìm tất cả form
    const frm1 = document.forms['frm1'] // tìm form với id = 'frm1'
    
    frm1['fname'].value // lấy trực tiếp value của input First name

    let text = '';

    for (let i = 0; i < x.length ;i++) {
      text += x.elements[i].value;
      // x.elements[i] từng phần tử trong form 
      // x.elements[i].value // value của từng phần tử trong form
    }

    DOM Animation
    // 
*/

/*
DOM Navigation

parentNode
childNodes[nodenumber]
firstChild
lastChild
nextSibling
previousSibling


    <html>

      <head>
        <title>DOM Tutorial</title>
      </head>

      <body>
        <h1>DOM Lesson one</h1>
        <p>Hello world!</p>
      </body>

    </html>
    // https://www.w3schools.com/js/pic_navigate.gif

*/


//Thao tác với class
// Thêm Class vào Một Phần Tử:
// Sử dụng classList để thêm một class mới vào một phần tử. classList.add()
// Sử dụng classList để xóa một class mới vào một phần tử. classList.remove()
// Kiểm Tra Sự Tồn Tại của Class trong Một Phần Tử: classList.contains('className')
// Chuyển Đổi Class Trong Một Phần Tử: classList.toggle()
const parentNode = document.getElementById("parent");
parentNode.classList.add('hide');
parentNode.classList.remove('hide');

parentNode.classList.add('show');
parentNode.classList.contains('abc')

parentNode.classList.toggle('showContent');


//Sự Kiện Click Động
/*
    <ul id="myList">
      <li onclick="changeColor(this, 'black')">Item 1</li>
      <li onclick="changeColor(this, 'red')">Item 2</li>
      <li onclick="changeColor(this, 'blue')">Item 3</li>
      <li onclick="changeColor(this, 'blue')">Item 3</li>
      <li onclick="changeColor(this, 'blue')">Item 3</li>
      <li onclick="changeColor(this, 'blue')">Item 3</li>
      <li onclick="changeColor(this, 'blue')">Item 3</li>
      <li onclick="changeColor(this, 'blue')">Item 3</li>
    </ul>

    const liList = document.querySelecterAll('#myList li');

    for(const li of liList) {
      li.addEventListener('click', changeColor);
    }

    function changeColor(element, color) {
        element.style.color = color;
    }
*/

//Tạo Một Ứng Dụng Đơn Giản Quản Lý Danh Bạ
// Tìm Kiếm và Lọc Danh Sách


const check = "hung tin vo";
if (!check) {
  console.log(check);
}