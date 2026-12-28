let api = "https://look-1-hm89.onrender.com";

let customersList = document.querySelector(".customers-list");
let clientId = document.querySelector("#clientId");
let userHeader = document.querySelector("#userHeader");
let userAdd = document.querySelector("#userAdd");
let usernameInput = document.querySelector("#usernameInput");
let telephoneInput = document.querySelector("#telephoneInput");
let foodsSelect = document.querySelector("#foodsSelect");
let ordersList = document.querySelector(".orders-list")
let foodsForm = document.querySelector('#foodsForm')

let users = [];
let selectedId = null;

// GET USER
async function getUsers() {
    let res = await fetch(api + "/users")
    res = await res.json()
    users = res.data

    customersList.innerHTML = ""
    for (const user of users) {
        customersList.innerHTML += `
        <li class="customer-item" onclick="selectUser(${user.userId})">
            <span class="customer-name">${user.username}</span>
            <a class="customer-phone" href="tel:${user.telephone}">${user.telephone}</a>
        </li>
        `
    }

    if (selectedId == null) {
        selectUser(users[0].userId)
    }
}
getUsers()

// SELECT USER
function selectUser(id) {
    selectedId = id;
    for (const user of users) {
        if (user.userId == id) {
        clientId.textContent = user.userId
        userHeader.textContent = user.username
        }
    }
}


// ADD USER
userAdd.addEventListener("submit", async (e) => {
    e.preventDefault()

    newUser = {
        username: usernameInput.value,
        telephone: telephoneInput.value
    }
    let res = await fetch(api + "/users", {
        method: "POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(newUser)
    })
    if (res.status == 201) {
        usernameInput.value = ""
        telephoneInput.value = ""
        getUsers();
    }
});


// get food
async function getFoods() {
    let res = await fetch(api + "/foods")
    res = await res.json()
    foods = res.data

    foodsSelect.innerHTML = ""
    for (const food of foods) {
        foodsSelect.innerHTML += `
        <option value="${food.foodId}">${food.food_name}</option>
        `
    }
}
getFoods()

// GET ORDER
async function getOrders() {
  const res = await axios.get(api + "/orders/" + selectedId);
  const orders = res.data.data;

  ordersList.innerHTML = "";
  for (const order of orders) {
    ordersList.innerHTML += `
      <li class="order-item">
        <img src="${api + order.foods[0].food_img}">
        <div>
          <span class="order-name">${order.foods[0].food_name}</span>
          <span class="order-count">${order.count}</span>
        </div>
      </li>
    `;
  }
}

// POST ORDER
foodsForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const res = await axios.post(api + "/orders", {
    userId: selectedId,
    foodId: Number(foodsSelect.value),
    count: Number(foodsCount.value),
  });

  if (res.data.status == 201) {
    foodsCount.value = "";
    getOrders();
  }
});
console.log("NEW FILE");




