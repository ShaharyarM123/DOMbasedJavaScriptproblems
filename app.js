// let students = [
//     { name: "Ali", marks: 85 },
//     { name: "Sara", marks: 92 },
//     { name: "John", marks: 78 }
// ];

// // get the table element from DOM
// let table = document.getElementById("studentTable");

// // create table header
// table.innerHTML = "<tr><th>Name</th><th>Marks</th></tr>";

// // loop through each student object
// students.forEach(student => {

//     // create a new row for every student
//     let row = document.createElement("tr");

//     // add name column
//     row.innerHTML = `
//         <td>${student.name}</td>
//         <td>${student.marks}</td>
//     `;

//     // append row to table
//     table.appendChild(row);
// });

//2

// let students = [
//     { name: "Ali", score: 88 },
//     { name: "Sara", score: 95 },
//     { name: "John", score: 79 }
// ];

// // start by assuming first student is top
// let topScorer = students[0];

// // loop to check who has higher score
// students.forEach(s => {
//     if (s.score > topScorer.score) {
//         topScorer = s; // update if higher found
//     }
// });

// // show result
// console.log("Top scorer:", topScorer.name, topScorer.score);


//3

// let products = [
//     { name: "Laptop", price: 40000 },
//     { name: "Mobile", price: 15000 },
//     { name: "Watch", price: 3000 }
// ];

// // function to filter products in range
// function filterProducts(min, max) {

//     // filter returns only items that match condition
//     let result = products.filter(p => p.price >= min && p.price <= max);

//     console.log(result); // show result
// }

// // call function
// filterProducts(5000, 30000);

//4
// function countWords() {

//     // get textarea text
//     let text = document.getElementById("text").value;

//     // convert to lowercase and split by spaces
//     let words = text.toLowerCase().split(" ");

//     // empty object for frequency
//     let freq = {};

//     // count each word
//     words.forEach(w => {
//         if (freq[w]) {
//             freq[w]++;  // if exists: +1
//         } else {
//             freq[w] = 1; // if first time: set to 1
//         }
//     });

//     // output result
//     let out = "";
//     for (let word in freq) {
//         out += `${word}: ${freq[word]} <br>`;
//     }

//     document.getElementById("output").innerHTML = out;
// }

//5

// let users = [
//     { name: "Ali", role: "Admin" },
//     { name: "Sara", role: "User" },
//     { name: "John", role: "Admin" },
//     { name: "Mary", role: "User" }
// ];

// // we will store roles as keys in this object
// let grouped = {};

// // loop through all users
// users.forEach(u => {

//     // if role group does NOT exist, create empty array
//     if (!grouped[u.role]) {
//         grouped[u.role] = [];
//     }

//     // push user into that role's array
//     grouped[u.role].push(u.name);
// });

// // display result on page
// let output1 = "";

// for (let role in grouped) {
//     // print role name
//     output1 += `<h3>${role}</h3>`;

//     // print all users under this role
//     grouped[role].forEach(name => {
//         output1 += `${name}<br>`;
//     });
// }

// document.getElementById("users").innerHTML = output;

// //6
// let products = [
//     { name: "Laptop", price: 45000 },
//     { name: "Mobile", price: 15000 },
//     { name: "Tablet", price: 30000 }
// ];

// // this variable tells whether we sort asc or desc
// let ascending = true;

// // function to show products on page
// function renderProducts() {
//     let html = "";

//     products.forEach(p => {
//         html += `${p.name} - Rs ${p.price}<br>`;
//     });

//     document.getElementById("products").innerHTML = html;
// }

// // toggle sorting order
// function toggleSort() {

//     if (ascending) {
//         // sort low → high
//         products.sort((a, b) => a.price - b.price);
//     } else {
//         // sort high → low
//         products.sort((a, b) => b.price - a.price);
//     }

//     // flip the boolean
//     ascending = !ascending;

//     renderProducts();
// }

// // initial display
// renderProducts();

// //7
// function makeObject() {

//     // get values
//     let n = document.getElementById("name").value;
//     let e = document.getElementById("email").value;
//     let a = document.getElementById("age").value;

//     // put inside object
//     let obj = {
//         name: n,
//         email: e,
//         age: a
//     };

//     // show object as text
//     document.getElementById("result").textContent = JSON.stringify(obj, null, 2);
// }

// //8
// let user = {
//     name: "Ali",
//     email: "ali@gmail.com",
//     address: {
//         city: "Karachi",
//         street: "ABC Road",
//         house: 221
//     }
// };

// // build HTML in a readable structure
// let output = `
//     <h3>User Info</h3>
//     Name: ${user.name}<br>
//     Email: ${user.email}<br>

//     <h4>Address</h4>
//     City: ${user.address.city}<br>
//     Street: ${user.address.street}<br>
//     House: ${user.address.house}
// `;

// document.getElementById("info").innerHTML = output;

//9
// let cart = [
//     { name: "Laptop", price: 40000, qty: 1 },
//     { name: "Mouse", price: 1500, qty: 2 },
//     { name: "Keyboard", price: 3000, qty: 1 }
// ];

// let html = "";
// let total = 0;

// // loop through each item
// cart.forEach(item => {

//     // calculate item total
//     let itemTotal = item.price * item.qty;

//     // add to grand total
//     total += itemTotal;

//     // print item line
//     html += `${item.name} — Rs ${item.price} x ${item.qty} = Rs ${itemTotal}<br>`;
// });

// // after loop, print total
// html += `<h3>Total = Rs ${total}</h3>`;

// document.getElementById("cart").innerHTML = html;

//10
// let items = [
//     { name: "Apple", type: "Fruit" },
//     { name: "Banana", type: "Fruit" },
//     { name: "Carrot", type: "Vegetable" },
//     { name: "Potato", type: "Vegetable" }
// ];

// function filterItems() {

//     // get all checkboxes
//     let boxes = document.querySelectorAll("input[type='checkbox']");

//     // find which categories are selected
//     let selected = [];

//     boxes.forEach(b => {
//         if (b.checked) {
//             selected.push(b.value);  // store selected types
//         }
//     });

//     // filter the items
//     let filtered = items.filter(i => selected.includes(i.type));

//     // if no checkbox selected → show all
//     if (selected.length === 0) filtered = items;

//     // display items
//     let html = "";
//     filtered.forEach(i => {
//         html += `${i.name}<br>`;
//     });

//     document.getElementById("list").innerHTML = html;
// }

//11

// let names = ["Ali", "Sara", "John", "Mary", "Bilal"];

// // this function runs every time user types
// function liveSearch() {

//     // get what user typed
//     let text = document.getElementById("search").value.toLowerCase();

//     // filter names that include the typed text
//     let filtered = names.filter(n => n.toLowerCase().includes(text));

//     // build output HTML
//     let html = "";
//     filtered.forEach(n => {
//         html += n + "<br>";
//     });

//     // show filtered results
//     document.getElementById("result").innerHTML = html;
// }

//12
// let tasks = []; // each task will be { title:"", completed:false }

// function addTask() {

//     // read input value
//     let text = document.getElementById("task").value;

//     // create task object
//     tasks.push({
//         title: text,
//         completed: false
//     });

//     // show updated list
//     render();
// }

// function render() {

//     // start empty HTML
//     let html = "";

//     // loop through all tasks
//     tasks.forEach((t, index) => {

//         // add strikethrough if completed
//         let style = t.completed ? "text-decoration: line-through" : "";

//         html += `
//             <div style="${style}">
//                 ${t.title}
//                 <button onclick="completeTask(${index})">Done</button>
//                 <button onclick="removeTask(${index})">Remove</button>
//             </div>
//         `;
//     });

//     document.getElementById("todo").innerHTML = html;
// }

// function completeTask(i) {
//     tasks[i].completed = true; // mark done
//     render();
// }

// function removeTask(i) {
//     tasks.splice(i, 1); // remove task
//     render();
// }

//13
// let userList = []; // array of user objects

// function addUser() {

//     // read input values
//     let n = document.getElementById("name").value;
//     let e = document.getElementById("email").value;

//     // create object
//     let obj = { name: n, email: e };

//     // push into array
//     userList.push(obj);

//     // re-render
//     renderUsers();
// }

// function renderUsers() {

//     // start empty
//     let html = "";

//     // loop through stored users
//     userList.forEach(u => {
//         html += `${u.name} — ${u.email}<br>`;
//     });

//     document.getElementById("users").innerHTML = html;
// }


//14
// let users = [
//     { name: "Ali", age: 20 },
//     { name: "Sara", age: 22 }
// ];

// // show all users
// function renderUsers() {

//     let html = "";

//     users.forEach((u, i) => {

//         html += `
//             ${u.name} - ${u.age}
//             <button onclick="editUser(${i})">Edit</button>
//             <br>
//         `;
//     });

//     document.getElementById("userList").innerHTML = html;
// }

// function editUser(index) {

//     // ask new values
//     let newName = prompt("Enter new name");
//     let newAge = prompt("Enter new age");

//     // update object values
//     users[index].name = newName;
//     users[index].age = newAge;

//     // re-render list
//     renderUsers();
// }

// renderUsers(); // initial display

//15
// let data = [
//     { name: "Ali", age: 20, city: "Karachi" },
//     { name: "Sara", age: 22, city: "Lahore" }
// ];

// // get table element
// let table = document.getElementById("dataTable");

// // create header using keys of first object
// let headers = Object.keys(data[0]);

// let headerRow = "<tr>";

// headers.forEach(h => {
//     headerRow += `<th>${h}</th>`;
// });

// headerRow += "</tr>";

// table.innerHTML = headerRow;

// // now add rows
// data.forEach(obj => {

//     let row = "<tr>";

//     // loop through each key in object
//     headers.forEach(h => {
//         row += `<td>${obj[h]}</td>`;
//     });

//     row += "</tr>";

//     table.innerHTML += row;
// });

//16
// function countChars() {

//     // get input text
//     let str = document.getElementById("text").value;

//     // empty object to store counts
//     let freq = {};

//     // loop through each character
//     for (let char of str) {

//         // ignore spaces (optional)
//         if (char === " ") continue;

//         // if character exists in object → add 1
//         if (freq[char]) {
//             freq[char]++;
//         } 
//         // else → set to 1
//         else {
//             freq[char] = 1;
//         }
//     }

//     // build output HTML
//     let html = "";
//     for (let key in freq) {
//         html += `${key}: ${freq[key]} <br>`;
//     }

//     document.getElementById("output").innerHTML = html;
// }

//17
// let categories = {
//     Electronics: {
//         Mobiles: {
//             Samsung: {},
//             iPhone: {}
//         },
//         Laptops: {
//             Dell: {},
//             HP: {}
//         }
//     },
//     Clothes: {
//         Men: {},
//         Women: {}
//     }
// };

// // recursive function to render nested objects
// function renderTree(obj) {

//     // start an unordered list
//     let html = "<ul>";

//     // loop through each key (category)
//     for (let key in obj) {

//         // add category name
//         html += `<li>${key}</li>`;

//         // if that category has subcategories
//         if (Object.keys(obj[key]).length > 0) {
//             html += renderTree(obj[key]); // recursively call again
//         }
//     }

//     html += "</ul>";

//     return html;
// }

// // show the result
// document.getElementById("categories").innerHTML = renderTree(categories);

//18
// let students = [
//     { name: "Ali", grade: "A" },
//     { name: "Sara", grade: "B" },
//     { name: "John", grade: "A" },
//     { name: "Mary", grade: "C" }
// ];

// // custom sorting function
// students.sort((a, b) => {

//     // first compare grades
//     if (a.grade < b.grade) return -1;
//     if (a.grade > b.grade) return 1;

//     // if grades are same → compare names
//     if (a.name < b.name) return -1;
//     if (a.name > b.name) return 1;

//     return 0;
// });

// // show result
// console.log(students);

//19
// function highlight() {

//     // get search word
//     let word = document.getElementById("search").value;

//     // get original paragraph text
//     let paragraph = document.getElementById("text").textContent;

//     // if input empty → show original text
//     if (word === "") {
//         document.getElementById("text").innerHTML = paragraph;
//         return;
//     }

//     // create regex to match the word globally, case-insensitive
//     let reg = new RegExp(word, "gi");

//     // replace matched text with highlighted span
//     let highlighted = paragraph.replace(reg, match => {
//         return `<mark>${match}</mark>`;
//     });

//     document.getElementById("text").innerHTML = highlighted;
// }

//20

// let countries = [
//     { code: "PK", name: "Pakistan" },
//     { code: "IN", name: "India" },
//     { code: "US", name: "United States" }
// ];

// // populate dropdown
// let select = document.getElementById("countries");

// countries.forEach(c => {
//     select.innerHTML += `<option value="${c.code}">${c.name}</option>`;
// });

// function showCountry() {

//     // get selected code
//     let selectedCode = select.value;

//     // find matching object
//     let found = countries.find(c => c.code === selectedCode);

//     // show details
//     document.getElementById("details").innerHTML =
//         `Code: ${found.code} <br> Name: ${found.name}`;
// }
