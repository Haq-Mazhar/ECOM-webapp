// import { firebaseConfig } from './config/firebase_Config.js'
// import { initializeApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
// import { getFirestore, collection, where, getDocs, query } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js";



// const app = initializeApp(firebaseConfig)
// const db = getFirestore(app)
// let catagory = document.getElementById("catagory")

// async function getAllCategory(){
//     let cataRef = collection(db,"Category")
//     let data = await getDocs(cataRef)
//     console.log(data.docs)
//     for(var i=0;i<data.docs.length;i++){
//         console.log(data.docs[i].data())
//         catagory.innerHTML+=`
//         <option>${data.docs[i].data()["categoryName"]}</option>
//         `
//     }


// }
// getAllCategory()


import { firebaseConfig } from './config/firebase_Config.js'
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getFirestore, serverTimestamp,collection,orderBy, where, getDocs, query, doc, setDoc } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
let category = document.getElementById("category")

let pname = document.getElementById("pname")
let pprice = document.getElementById("pprice")
let pdescription = document.getElementById("pdescription")
let ppicture = document.getElementById("ppicture")

//product List table
let productsList = document.getElementById("products")

let loading = document.getElementById("loading")

// ppicture.addEventListener("change",function(){})


const cloudName = "zmpw6oge"
const bucket = "StorageBucket"

function ShowERROR(message) {
    Toastify({
        text: message,
        duration: 1000,
        // destination: "https://github.com/apvarun/toastify-js",
        newWindow: true,
        close: true,
        gravity: "bottom", // `top` or `bottom`
        position: "center", // `left`, `center` or `right`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
            background: "linear-gradient(to right, red)",
        },
        onClick: function () { } // Callback after click
    }).showToast();

}


async function addNewProduct() {
    console.log(ppicture.files.length == 0)

    let CatValue = category.options[category.selectedIndex].innerText
    let CatKey = category.value

    if (CatValue == "Open this select Category") {
        console.log("set 1")
        ShowERROR("Please select cateory")
    }
    else if (pname.value == "") {
        ShowERROR("Enter Product name")
        console.log("set 2")


    }
    else if (pprice.value == "") {
        ShowERROR("Enter Product price")

    }
    else if (pdescription.value == "") {
        ShowERROR("Enter Product description")

    }
    else if (ppicture.files.length == 0) {
        ShowERROR("Please select product picture")
    }
    else {
        let pimageurl = await imageUpload(ppicture.files[0])
        console.log(pimageurl)

        let pobject = {
            productName: pname.value,
            productPrice: pprice.value,
            productDescription: pdescription.value,
            productCategory: CatValue,
            productCategoryKey: CatKey,
            productImageUrl: pimageurl,
            createdAt: serverTimestamp()

        }
        console.log(pobject)
        var productRef = doc(collection(db, "Products"))
        await setDoc(productRef, pobject)

        let modalElement = document.getElementById("productModal")
        let modal = bootstrap.Modal.getInstance(modalElement)
        modal.hide()

        getAllProduct()
        
        ShowERROR("aDD nEW PROFDUCT")
    }


}

window.addNewProduct = addNewProduct


async function getAllProduct() {
    // const productRef = collection(db, "Products")
    // const data = await getDocs(productRef)

    const q = query(
      collection(db, "Products"), // Replace "products" with your collection name
      orderBy("createdAt", "asc") // "asc" is ascending (oldest to newest)
    );

    // 2. Execute the query
    const data = await getDocs(q);
    console.log(data.docs)
    productsList.innerHTML = `
     <tr>
                    <th>S.No</th>
                    <th>product Name</th>
                    <th>Category</th>
                    <th>price</th>
                    <th>Image</th>
                    
                    <th>Status</th>
                </tr>
                
    ` 
let i=0;
    for (var value of data.docs) {
        i+=1;
        console.log(value.data())
        productsList.innerHTML += `
          <tr>
                    <th>${i}</th>
                    <th>${value.data()["productName"]}</th>
                    <th>${value.data()["productCategory"]}</th>
                    <th>${value.data()["productPrice"]}</th>
                    <th>
                    <img class='profile'  src=${value.data()["productImageUrl"]} />
                   </th>
                    
                    
                   <th>
                        <button id=${value.data()['categoryKey']} class='btn btn-success' onclick='editCatagory(this)'>Edit</button>    
                        <button id=${value.data()['categoryKey']} class='btn btn-danger' onclick='DeleteDoc(this)'>Delete</button>    

                    </th>

                </tr>
        `
    }




}

getAllProduct()


async function imageUpload(image) {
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


async function getAllcategory() {
    let catRef = collection(db, "Category")
    let data = await getDocs(catRef)
    console.log(data.docs)
    for (var i = 0; i < data.docs.length; i++) {
        console.log(data.docs[i].data())
        category.innerHTML += `
        <option value=${data.docs[i].data()["categoryKey"]}>${data.docs[i].data()["categoryName"]}</option>
        `
    }
}

getAllcategory()

//hello new changes

//add new push

