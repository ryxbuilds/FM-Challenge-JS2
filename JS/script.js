"use strict";

console.log("JS loaded");

const submitBtn = document.querySelector(".btn-1");
const successPage = document.querySelector(".modal");
const imageCard = document.querySelector(".image-container");
const textCard = document.querySelector(".text-section");
const dismissBtn = document.querySelector(".btn-2");
const emailError = document.getElementById("email-error");
const emailInput = document.querySelector(".email-box");
const cardContainer = document.querySelector(".card");

// Regex
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Success Page function
const successKey = function () {
  successPage.classList.toggle("hidden");
  imageCard.classList.toggle("hidden");
  textCard.classList.toggle("hidden");
};

// Input Reset when typing starts
emailInput.addEventListener("input", function () {
  emailError.textContent = "";
});

// Function Form submission Queries
const secondPage = function (e) {
  e.preventDefault();

  // Email variable
  const email = emailInput.value.trim();

  if (email === "") {
    emailError.textContent = "Valid Email Required";
    emailInput.classList.add("error");
    return;
  }

  if (!emailRegex.test(email)) {
    emailError.textContent = "Valid Email Required";
    emailInput.classList.add("error");

    return;
  }

  if (email.length < 3) {
    emailError.textContent = "valid Email required";
    emailInput.classList.add("error");

    return;
  }
  successKey(); // Calling a function
};

// Dismiss button function and the reset
const dismissPge = function (e) {
  event.preventDefault(); // Prevents the default behavior

  successPage.classList.add("hidden");
  imageCard.classList.remove("hidden");
  textCard.classList.remove("hidden");

  emailError.textContent = "";
  emailInput.classList.remove("error");
};

submitBtn.addEventListener("click", secondPage);
dismissBtn.addEventListener("click", dismissPge);
