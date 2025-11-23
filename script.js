// index
const bar = document.getElementById('bar');
const closeNav = document.getElementById('close');
const nav = document.getElementById('navbar');


if (bar) {
   bar.addEventListener('click', () => {
      nav.classList.add('active');
   })
}

if (closeNav) {
   closeNav.addEventListener('click', () => {
     nav.classList.remove('active');
   })
}

// sproduct
const mainImg = document.getElementById('mainImg');
const smallImg = document.getElementsByClassName('small-img');

smallImg[0].onclick = function() {
   mainImg.src = smallImg[0].src;
}
smallImg[1].onclick = function() {
   mainImg.src = smallImg[1].src;
}
smallImg[2].onclick = function() {
    mainImg.src = smallImg[2].src;
}
smallImg[3].onclick = function() {
    mainImg.src = smallImg[3].src;
}

// cart
const itemForm = document.getElementById('item-form');
const itemInput = document.getElementById('item-input');
const itemList = document.getElementById('item-list');
const btnClear = document.getElementById('btn-clear');
const filterItems = document.getElementById('filter-items');
const addItems = document.getElementById('add');
const btnForm = itemForm.querySelector('button');
isEditMode = false;


function displayItems() {
 const itemFromStorage = getItemFromStorage();

 itemFromStorage.forEach((item) => addItemToDom(item));

  resetUI();
}

function onAddItemSubmit (e) {
    e.preventDefault();

    const items = itemInput.value.toUpperCase();
    
    if(items === '') {
        alert('Please input item!');
        return;
    }

    if(isEditMode) {
      const itemToEdit = itemList.querySelector('.edit-mode');

      removeItemFromStorage(itemToEdit.textContent);
      itemToEdit.classList.remove('edit-mode');

      itemToEdit.remove();

      isEditMode = false;
    } else {
    if(checkIfItemExists(items)) {
      alert('item already exists!')
      return;
    }
    }

    addItemToDom(items);

    addItemToStorage(items);

    itemInput.value = '';

    resetUI();
}


function addItemToDom(item) {
  const li = document.createElement('li');
  li.appendChild(document.createTextNode(item));

  const button = createButton('remove-item');

  li.appendChild(button);

  itemList.appendChild(li);
}

function createButton(classes) {
    const button = document.createElement('button');
    button.className = classes;
    const icon = createIcon();
    button.appendChild(icon);
    return button;
}

function createIcon() {
   const icon = document.createElement('i');   
   return icon;
}

function addItemToStorage(item) {
  const itemFromStorage = getItemFromStorage();

  itemFromStorage.push(item)

  localStorage.setItem('items', JSON.stringify(itemFromStorage));
}

function getItemFromStorage() {
  let itemFromStorage;

  if(localStorage.getItem('items') === null) {
    itemFromStorage = [];
  } else {
    itemFromStorage = JSON.parse(localStorage.getItem('items'));
  }

  return itemFromStorage;
}

function checkIfItemExists(item) {
  const itemFromStorage = getItemFromStorage();
  return itemFromStorage.includes(item);
}

function onClickItem(e) {
  if(e.target.parentElement.classList.contains('remove-item')) {
    removeItem(e.target.parentElement.parentElement);
  } else {
    setItemToEdit(e.target);
  }
}

function setItemToEdit(item) {
  isEditMode = true;

  itemList.querySelectorAll('li').forEach(i => i.classList.remove('edit-mode'));
  
  item.classList.add('edit-mode');
  btnForm.innerHTML = '<span>Update</span>';
  btnForm.style.background = '#22b822';
  itemInput.value = item.textContent;
}



function removeItem(item) {
  if(confirm('Are you certain?')) {

    item.remove()

    removeItemFromStorage(item.textContent);

    resetUI();
  }
}

function removeItemFromStorage(item) {
  let itemFromStorage = getItemFromStorage();

  itemFromStorage = itemFromStorage.filter((i) => i !== item);

  localStorage.setItem('items', JSON.stringify(itemFromStorage));
}



function clearItems() {
    while(itemList.firstChild) {
        itemList.removeChild(itemList.firstChild)
    }

    localStorage.removeItem('items');
    
    resetUI();
}

function filterItem(e) {
  const items = itemList.querySelectorAll('li');
  const text = e.target.value.toLowerCase();

  items.forEach((item) => {
    itemName = item.firstChild.textContent.toLowerCase();

    if(itemName.indexOf(text) !== -1) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  })
}

function resetUI() {
  itemInput.value = ''

    const items = itemList.querySelectorAll('li');

    if(items.length === 0) {
      filterItems.style.display = 'none';
      btnClear.style.display = 'none';
    } else {
      filterItems.style.display = 'block';
      btnClear.style.display = 'block';
    }

    btnForm.innerHTML = '<button id="add"><span>+</span>Add Item</button>'
    btnForm.style.backgroundColor = 'rgb(4, 4, 37)'

    isEditMode = false
}

function init() {
  itemForm.addEventListener('submit', onAddItemSubmit);
  itemList.addEventListener('click', onClickItem);
  btnClear.addEventListener('click', clearItems);
  filterItems.addEventListener('input', filterItem);
  document.addEventListener('DOMContentLoaded', displayItems);

  resetUI();
}

init();



