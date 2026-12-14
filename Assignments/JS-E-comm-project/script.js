const formDiv = document.querySelector(".form");
const createBtn = document.querySelector("#product");
const closeForm = document.querySelector("#cross");
const form = document.querySelector("form");
const productDiv = document.querySelector(".products");

const productsArr = [];
let updateIndex = null;

let ui = () => {
  productDiv.innerHTML = "";
  productsArr.forEach((elem,index) => {
    productDiv.innerHTML += `<div class="product-card">
          <div class="img">
            <img
              src="${elem.image}"
              alt="Shoe image"
            />
          </div>
          <div class="title">
            <h3>${elem.productName}</h3>
            <p>${elem.description}</p>
            <p>${elem.price}</p>
          </div>
          <div class="btns">
            <button onclick="updateProduct('${elem.productName}')" id="update">Update</button>
            <button onclick="deleteProduct(${index})" id="delete">Delete</button>
          </div>
        </div>`;
  });
};

createBtn.addEventListener("click", () => {
  formDiv.style.display = "flex";
  form[4].innerHTML = "Create";
});

closeForm.addEventListener("click", () => {
  formDiv.style.display = "none";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let productName = e.target[0].value;
  let description = e.target[1].value;
  let price = e.target[2].value;
  let image = e.target[3].value;

  if (
    productName.trim() === "" ||
    description.trim() === "" ||
    price === "" ||
    image === ""
  ) {
    alert("Please fill all the fields");
    return;
  }

  let obj = {
    productName,
    description,
    price,
    image,
  };

  if (updateIndex !== null) {
    productsArr[updateIndex] = obj;
    updateIndex = null;
  } else {
    productsArr.push(obj);
  }

  ui();

  form.reset();
  formDiv.style.display = "none";
});

const updateProduct = (name) => {
  formDiv.style.display = "flex";

  let product = productsArr.find((elem) => elem.productName === name);
  updateIndex = productsArr.findIndex((elem) => elem.productName === name);

  form[0].value = product.productName;
  form[1].value = product.description;
  form[2].value = product.price;
  form[3].value = product.image;
  form[4].innerHTML = "Update";
};

const deleteProduct = (index) => {
  productsArr.splice(index, 1);
  ui();
};
