"use strict";

const submitBtn = document.querySelector(".btn-1");
const successPage = document.querySelector(".modal");

const secondPage = function (e) {
  e.preventDefault();
  successPage.classList.remove(".hidden");
};

submitBtn.addEventListener("click", secondPage);

//  submitBtn.addEventListener('click') {
//     e.preventDefault();
// }
