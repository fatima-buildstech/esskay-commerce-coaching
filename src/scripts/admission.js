import app from "../lib/firebase.js";

import {
  getFirestore,
  collection,
  addDoc,
} from "firebase/firestore";

const db = getFirestore(app);

document.addEventListener("DOMContentLoaded", () => {

  const form = document.querySelector("form");

  if (!form) return;

  form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());

    try {

      await addDoc(collection(db, "admissions"), data);

      alert("Application Submitted Successfully!");

      form.reset();

    } catch (err) {

      console.error(err);

      alert("Submission Failed.");

    }

  });

});