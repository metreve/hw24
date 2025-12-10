// pirobas ver mivxvdi

let instanceNew = function (type) {
  let el = document.createElement(type);
  document.body.appendChild(el);
  return el;
};

let clearElementsOfType = function (type) {
  let table = document.body.children;

  for (let i = 0; i < table.length; i++) {
    let object = table[i];
    if (object.tagName == type.toUpperCase()) {
      object.remove();
    }
  }
};

let currentId = 0;
let data;
let button = document.getElementById("btn");

async function getdata() {
  try {
    let response = await fetch("https://fakestoreapi.com/products");
    data = await response.json();
    return data;
  } catch {}
}

data = getdata();

// theres probably a better way to do this
let createElements = function (type, type2, content1, content2) {
  let text1 = instanceNew(type);
  text1.textContent = content1;
  let text2 = instanceNew(type2);
  text2.textContent = content2;
};

let randomizeItem = function () {
  if (!data || data.length === 0) {
    console.warn("Data Ver Moidzebna, vcadot xelaxla");
    getdata();
    return;
  }

  let num = Math.floor(Math.random() * 20) + 1;

  num == currentId ? randomizeItem() : (currentId = num);
  let item = data[num];
  let itemName = item.title;
  let price = item.price;

  clearElementsOfType("h3");
  clearElementsOfType("h1");

  createElements("h1", "h3", itemName, price + "$");
};

button.addEventListener("click", randomizeItem);
