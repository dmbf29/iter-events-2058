// console.log("Hello from JavaScript!");

// /////////
// The basic: forEach + using a defined arrow function
// /////////
const students = ["Gaetan", "Hyelim", "Andrew", "Monika"];

// students.each do |student|
//   puts "Hello #{student}"
// end

// students.forEach((student) => {

// })

const greeting = (student) => {
  console.log(`Hello ${student}`);
};

// students.forEach(greeting);

// greeting("name");
// console.log(students.length);

// /////////
// Iterator
// /////////
// create an ordered list and put them at the bottom of my HTML page
const otherStudents = ["Vince", "Paul", "Joel", "Kaleb"];

let liElements = "";
otherStudents.forEach((student) => {
  liElements += `<li class="student-card">${student}</li>`;
});
// console.log(liElements);
const ulElement = `<ul>${liElements}</ul>`;
// console.log(ulElement);

document.body.insertAdjacentHTML("beforeend", ulElement);

// To get the same element next to it:
// element.nextElementSibling

// Add a 🤓 to each students name
const studentCards = document.querySelectorAll(".student-card");
studentCards.forEach((li) => {
  // console.log(li);
  li.innerText = `🤓 ${li.innerText}`;
});

// /////////
// Data attributes
// /////////
const dataLis = document.querySelectorAll(".dev");
dataLis.forEach((li) => {
  li.innerText = `${li.innerText} (${li.dataset.role})`;
});

// /////////
// Events
// /////////

// element.addEventListener(eventType, (event) => {
// Do something (callback)
// });

const photos = document.querySelectorAll(".student-img");
// console.log(photos);
photos.forEach((photo) => {
  photo.addEventListener("click", (event) => {
    // currentTarget is the element that got clicked on
    // console.log(event.currentTarget);
    event.currentTarget.classList.toggle("selected");
  });
});

const button = document.querySelector("#link");
button.addEventListener("click", (event) => {
  event.preventDefault();

  event.currentTarget.innerText = "I was clicked!";
});

// checkbox.checked = true;

const selectAll = document.querySelector("#select-all");
const checkboxes = document.querySelectorAll(".form-check-input");

// console.log(selectAll);
// console.log(checkboxes);

selectAll.addEventListener("click", (event) => {
  checkboxes.forEach((checkbox) => {
    console.log(checkbox);
    checkbox.checked = true;
  });
});
