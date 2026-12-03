import {  firebaseConfig } from './firebaseConfig.js';
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import { getAuth,sendPasswordResetEmail   } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";
 

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)

const forgetLink = document.getElementById("forgetlink")
const email = document.getElementById("email") 


forgetLink.addEventListener("click",async()=>{
    await sendPasswordResetEmail (auth,email.value)
    
    .then((user)=>{
        alert("reset link send if account exists")
    })
    .catch((e)=>{
        console.log(e)
    })
})

