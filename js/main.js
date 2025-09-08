// let productName = document.getElementById("productName");
// let productCatogery = document.getElementById("productCatogery");
// let productPrice = document.getElementById("productPrice");
// let productImage = document.getElementById("productImage");
// let productDescription = document.getElementById("productDescription");

// var productList = [];
// if(localStorage.getItem("products") != null)
// {
//     productList=JSON.parse(localStorage.getItem("products"))
// displayProducts(); 
// }


// productList=JSON.parse(localStorage.getItem("products")) || [];
// displayProducts();

// function getInputsValues(){

// var objectValues = {
// title: productName.value,
// category: productCatogery.value,
// price: productPrice.value,
// description: productDescription.value
// }
// productList.push(objectValues);
// console.log(productList);
// displayProducts()
// localStorage.setItem("products", JSON.stringify(productList));

// }
// function displayProducts(){
// var data = "";
// for(var i=0; i<productList.length; i++){
// data+=` <div class="col-md-3 shadow bg-black text-white rounded-3 ">
//       <img class="w-100" src="imges/image.png" alt="">
//       <div class="p-3 ">
//         <h4>${productList[i].title}</h4>
//         <h6>${productList[i].category}</h6>
//         <p>${productList[i].price}</p>
//         <p>${productList[i].description} </p>
//         <button class="btn btn-warning"><i class="fa-solid fa-pen-to-square"></i></button>
//         <button class="btn btn-danger"><i class="fa-solid fa-trash"></i></button>
//       </div>
//     </div>`
// } 
// document.getElementById("row").innerHTML = data;

// }











let title = document.getElementById("productName");
let category = document.getElementById("productCatogery");
let price = document.getElementById("productPrice");
let image = document.getElementById("productImage");
let description = document.getElementById("productDescription");
let searchInput = document.getElementById("searchInput");

let defaultImage = "https://cdn-icons-png.flaticon.com/512/685/685655.png"; // صورة افتراضية

let list = JSON.parse(localStorage.getItem("list")) || [];
displayProducts();

function getInputsValues() {
  let file = image.files[0]; // الصورة المختارة
  if (file) {
    let reader = new FileReader();
    reader.onload = function (e) {
      let object = {
        title: title.value,
        category: category.value,
        price: price.value,
        image: e.target.result,
        description: description.value,
      };
      list.push(object);
      localStorage.setItem("list", JSON.stringify(list));
      displayProducts();
      resetf();
    };
    reader.readAsDataURL(file);
  } else {
    // صورة افتراضية لو مفيش صورة
    let object = {
      title: title.value,
      category: category.value,
      price: price.value,
      image: defaultImage,
      description: description.value,
    };
    list.push(object);
    localStorage.setItem("list", JSON.stringify(list));
    displayProducts();
    resetf();
  }
}

function displayProducts() {
  var data = "";
  for (var i = 0; i < list.length; i++) {
    data += ` 
    <div class="col-md-3 shadow bg-black text-white rounded-3 m-2">
      <img class="w-100" src="${list[i].image}" alt="">
      <div class="p-3">
        <h4>${list[i].title}</h4>
        <h6>${list[i].category}</h6>
        <p>${list[i].price}</p>
        <p>${list[i].description}</p>
        <button onclick="editProduct(${i})" class="btn btn-warning"><i class="fa-solid fa-pen-to-square"></i></button>
        <button onclick="deleteProduct(${i})" class="btn btn-danger"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`;
  }
  document.getElementById("row").innerHTML = data;
}

function resetf() {
  title.value = "";
  category.value = "";
  price.value = "";
  description.value = "";
  image.value = "";
}

var i;
function deleteProduct(index) {
  list.splice(index, 1);
  displayProducts();
  localStorage.setItem("list", JSON.stringify(list));
}

function editProduct(index) {
  i = index;
  document.getElementById("update").style.display = "block";
  document.getElementById("add").style.display = "none";
  title.value = list[index].title;
  category.value = list[index].category;
  price.value = list[index].price;
  description.value = list[index].description;
  image.value = "";
}

function saveProducts() {
  document.getElementById("update").style.display = "none";
  document.getElementById("add").style.display = "block";

  let file = image.files[0];
  if (file) {
    // لو اختار صورة جديدة
    let reader = new FileReader();
    reader.onload = function (e) {
      list[i].title = title.value;
      list[i].category = category.value;
      list[i].price = price.value;
      list[i].description = description.value;
      list[i].image = e.target.result; // استبدال الصورة القديمة

      localStorage.setItem("list", JSON.stringify(list));
      displayProducts();
      resetf();
    };
    reader.readAsDataURL(file);
  } else {
    // لو ما اختارش صورة جديدة
    list[i].title = title.value;
    list[i].category = category.value;
    list[i].price = price.value;
    list[i].description = description.value;
    list[i].image = list[i].image || defaultImage;

    localStorage.setItem("list", JSON.stringify(list));
    displayProducts();
    resetf();
  }
}

// بحث في المنتجات
searchInput.addEventListener("input", () => {
  var data = "";
  for (var i = 0; i < list.length; i++) {
    if (list[i].title.toLowerCase().includes(searchInput.value.toLowerCase())) {
      data += ` 
      <div class="col-md-3 shadow bg-black text-white rounded-3 m-2">
        <img class="w-100" src="${list[i].image}" alt="">
        <div class="p-3">
          <h4>${list[i].title.toLowerCase().replace(searchInput.value.toLowerCase(), `<span>${searchInput.value.toLowerCase()}</span>`)}</h4>
          <h6>${list[i].category}</h6>
          <p>${list[i].price}</p>
          <p>${list[i].description}</p>
          <button onclick="editProduct(${i})" class="btn btn-warning"><i class="fa-solid fa-pen-to-square"></i></button>
          <button onclick="deleteProduct(${i})" class="btn btn-danger"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>`;
    }
  }
  document.getElementById("row").innerHTML = data;
});

























































// let div=document.querySelector("div");
// div.onmousemove=(e)=>{
// div.innerHTML=`<h1> X:${e.offsetX} Y: ${e.offsetY}</h1>`;

// }





// let images= document.querySelectorAll("img");
// parent=document.querySelector(".parent");
// for(let i=0; i<images.length; i++){
// images[i].onmouseenter=()=>{

// parent.style.backgroundImage=`url(${images[i].src})`;
// parent.style.backgroundSize="cover";
// images[i].onmouseleave=()=>{
// parent.style.backgroundImage="none";
// }
// }
// } 



























// let inputName = document.getElementById("inputName");
// let lest=document.getElementById("row");
// function addinput(){
//     cartona="";
//     cartona+=`<li>${inputName.value}</li>`;
//     document.getElementById("row").innerHTML+= cartona;
//     console.log(cartona);
    
// }