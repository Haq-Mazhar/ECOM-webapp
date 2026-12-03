
import {  firebaseConfig } from './firebaseConfig.js';
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import { getAuth,createUserWithEmailAndPassword, sendEmailVerification } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";
import {getFirestore, doc, setDoc }  from "https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js";


 
const app =   initializeApp (  firebaseConfig);
const auth = getAuth(app);
console.log(auth);

const db = getFirestore(app)


const signup = document.getElementById("signup");
const email = document.getElementById("email")
const password = document.getElementById("password")
const name = document.getElementById("name")
const contactNo = document.getElementById("contactNo")
const age = document.getElementById("age");
const cnic = document.getElementById("cnic");
const gender = document.querySelector('input[name="gender"]:checked');
const imageUploadVIEW = document.getElementById("imageUpload")
const imageView = document.getElementById("imageView")

let image="";

cnic.addEventListener("input", function () {

    let value = cnic.value.replace(/\D/g, "");

    value = value.substring(0, 13);

    if (value.length > 5 && value.length <= 12) {
        value = value.substring(0, 5) + "-" + value.substring(5);
    } 
    else if (value.length > 12) {
        value = value.substring(0, 5) + "-" +
                value.substring(5, 12) + "-" +
                value.substring(12, 13);
    }

    cnic.value = value;
});


const cloudName = "s94e0gos"
const bucket = "StorageBucket"

imageUploadVIEW.addEventListener("change", async function (e) {
    image = e.target.files[0]
   const objectUrl = URL.createObjectURL(image)
   imageView.src = objectUrl
   imageView.style.borderRadius = "50%"
   imageView.style.width = "100px"
   imageView.style.height = "100px"
})

async function imageUpload() {
   try {
      
      const formData = new FormData()
      formData.append("file", image)
      formData.append("upload_preset", bucket)

      const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
         method: "POST",
         body: formData
      })
      const data = await response.json()
      console.log(data.secure_url)
      return data.secure_url
   }
   catch (e) {

   }
}



signup.addEventListener("click", async function () {

   await createUserWithEmailAndPassword(auth, email.value, password.value)

   .then(async (userget) => {

      console.log(userget);

      await sendEmailVerification(userget.user);
      const imgUp = await imageUpload();

      const gender = document.querySelector('input[name="gender"]:checked');

      await setDoc(doc(db, "users", userget.user.uid), { //account verify send link
         email: email.value,
         password:password.value,
         name: name.value,
         contactNo: contactNo.value,
         age: age.value,
         cnic: cnic.value,
         gender: gender.value,
         imageUrl : imgUp
      });

      alert("Account Created & Email send Successfully");

      window.location.href = "./login.html";

   })
   .catch((e) => {
      console.log(e);
   });

});
