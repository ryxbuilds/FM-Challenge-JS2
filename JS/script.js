"use strict";

console.log("JS loaded");

const submitBtn = document.querySelector(".btn-1");
const successPage = document.querySelector(".modal");
const imageCard = document.querySelector(".image-container");
const textCard = document.querySelector(".text-section");
const dismissBtn = document.querySelector(".btn-2");
const emailForm = document.getElementById(".email-error");

const secondPage = function (e) {
  e.preventDefault();

  successPage.classList.toggle("hidden");

  imageCard.classList.toggle("hidden");
  textCard.classList.toggle("hidden");

  successPage.style.width = "28rem";
  successPage.style.margin = "0 auto 0 auto";
};

submitBtn.addEventListener("click", secondPage);
dismissBtn.addEventListener("click", secondPage);
