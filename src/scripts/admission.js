import app from "../lib/firebase.js";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const db = getFirestore(app);

document.addEventListener("DOMContentLoaded", () => {

  console.log("Admission JS Loaded");

  const form = document.querySelector("form");

  if (!form) {
    console.log("Form not found");
    return;
  }

  console.log("Form found");

  form.addEventListener("submit", async (e) => {

    console.log("Submit clicked");

    e.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());

    try {
      await addDoc(collection(db, "admissions"), data);

      console.log("Saved to Firestore");

      alert("Application Submitted Successfully!");

      form.reset();

    } catch (err) {

      console.error(err);

      alert("Submission Failed.");

    }

  });

});