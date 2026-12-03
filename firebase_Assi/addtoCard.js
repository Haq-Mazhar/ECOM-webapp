import { firebaseConfig } from './firebaseConfig.js'
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import { getFirestore, doc, getDoc,getDocs,collection } from 'https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js';


const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getFirestore(app)

let data = JSON.parse(localStorage.getItem("products")) || []
let addToCard = document.getElementById("addToCard")


let name = document.getElementById("name")
let image = document.getElementById("image")

function showAllItem() {
    for (var i in data) {

        addToCard.innerHTML += `
        <tr>
         <td>${Number(i)+1}</td>
            <td>
            <img src='${data[i]["productImageUrl"]}'/></td>
            <td>${data[i]["productName"]}</td>
             <td>${data[i]["productCategory"]}</td>
              <td>${data[i]["productPrice"]}</td> 
              <td>
              <button>+</button>
              ${data[i]["quantity"]}
              <button>-</button>
              
              </td>
        </tr>
        `
    }
}



async function getCurrentUser() {
    await onAuthStateChanged(auth, async function (user) {
        console.log(user.uid)
        const userRef = doc(db, "users", user.uid);
        const data = await getDoc(userRef)
        console.log(data.data())
        if (data.exists()) {
            name.innerText = `Welcome ${data.data()["name"]}`
            image.src = data.data()["imageUrl"]
        }
    })

}

function logOut() {
    signOut(auth)
    localStorage.clear()
    location.replace("login.html")
}

window.logOut = logOut


showAllItem()
getCurrentUser()

