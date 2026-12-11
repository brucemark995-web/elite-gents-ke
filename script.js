const WHATSAPP_NUMBER = "254115618772";
const brands = [
 {
  "key": "boss",
  "name": "BOSS",
  "blurb": "Hugo Boss casual sneakers & suede loafers",
  "cover": "assets/products/thumbs/shoe-02.jpeg",
  "count": 16
 },
 {
  "key": "prada",
  "name": "PRADA",
  "blurb": "Milano sneakers in leather",
  "cover": "assets/products/thumbs/shoe-28.jpeg",
  "count": 7
 },
 {
  "key": "dg",
  "name": "DOLCE & GABBANA",
  "blurb": "Printed statement sneakers",
  "cover": "assets/products/thumbs/shoe-33.jpeg",
  "count": 3
 },
 {
  "key": "moncler",
  "name": "MONCLER",
  "blurb": "Sporty retro runners",
  "cover": "assets/products/thumbs/shoe-39.jpeg",
  "count": 4
 },
 {
  "key": "lv",
  "name": "LOUIS VUITTON",
  "blurb": "Monogram-textured sneakers",
  "cover": "assets/products/thumbs/shoe-09.jpeg",
  "count": 3
 },
 {
  "key": "santoni",
  "name": "SANTONI",
  "blurb": "Washed denim-look loafers",
  "cover": "assets/products/thumbs/shoe-43.jpeg",
  "count": 3
 },
 {
  "key": "ysl",
  "name": "SAINT LAURENT",
  "blurb": "Clean white court sneakers",
  "cover": "assets/products/thumbs/shoe-11.jpeg",
  "count": 1
 },
 {
  "key": "numeris",
  "name": "NUMERIŚ",
  "blurb": "Suede & monogram sneakers",
  "cover": "assets/products/thumbs/shoe-21.jpeg",
  "count": 4
 },
 {
  "key": "more",
  "name": "MORE STYLES",
  "blurb": "Other designer picks",
  "cover": "assets/products/thumbs/shoe-16.jpeg",
  "count": 6
 }
];
const products = [
 {
  "id": 1,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Sneaker 01",
  "type": "sneakers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-01.jpeg",
  "thumb": "assets/products/thumbs/shoe-01.jpeg"
 },
 {
  "id": 2,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Sneaker 02",
  "type": "sneakers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-02.jpeg",
  "thumb": "assets/products/thumbs/shoe-02.jpeg"
 },
 {
  "id": 3,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Sneaker 03",
  "type": "sneakers",
  "tag": "NEW ARRIVAL",
  "image": "assets/products/shoe-03.jpeg",
  "thumb": "assets/products/thumbs/shoe-03.jpeg"
 },
 {
  "id": 4,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Sneaker 04",
  "type": "sneakers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-07.jpeg",
  "thumb": "assets/products/thumbs/shoe-07.jpeg"
 },
 {
  "id": 5,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Loafer 05",
  "type": "loafers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-12.jpeg",
  "thumb": "assets/products/thumbs/shoe-12.jpeg"
 },
 {
  "id": 6,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Loafer 06",
  "type": "loafers",
  "tag": "NEW ARRIVAL",
  "image": "assets/products/shoe-13.jpeg",
  "thumb": "assets/products/thumbs/shoe-13.jpeg"
 },
 {
  "id": 7,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Loafer 07",
  "type": "loafers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-14.jpeg",
  "thumb": "assets/products/thumbs/shoe-14.jpeg"
 },
 {
  "id": 8,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Loafer 08",
  "type": "loafers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-15.jpeg",
  "thumb": "assets/products/thumbs/shoe-15.jpeg"
 },
 {
  "id": 9,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Sneaker 09",
  "type": "sneakers",
  "tag": "NEW ARRIVAL",
  "image": "assets/products/shoe-24.jpeg",
  "thumb": "assets/products/thumbs/shoe-24.jpeg"
 },
 {
  "id": 10,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Sneaker 10",
  "type": "sneakers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-25.jpeg",
  "thumb": "assets/products/thumbs/shoe-25.jpeg"
 },
 {
  "id": 11,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Sneaker 11",
  "type": "sneakers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-26.jpeg",
  "thumb": "assets/products/thumbs/shoe-26.jpeg"
 },
 {
  "id": 12,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Sneaker 12",
  "type": "sneakers",
  "tag": "NEW ARRIVAL",
  "image": "assets/products/shoe-27.jpeg",
  "thumb": "assets/products/thumbs/shoe-27.jpeg"
 },
 {
  "id": 13,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Sneaker 13",
  "type": "sneakers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-35.jpeg",
  "thumb": "assets/products/thumbs/shoe-35.jpeg"
 },
 {
  "id": 14,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Sneaker 14",
  "type": "sneakers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-36.jpeg",
  "thumb": "assets/products/thumbs/shoe-36.jpeg"
 },
 {
  "id": 15,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Sneaker 15",
  "type": "sneakers",
  "tag": "NEW ARRIVAL",
  "image": "assets/products/shoe-37.jpeg",
  "thumb": "assets/products/thumbs/shoe-37.jpeg"
 },
 {
  "id": 16,
  "brand": "boss",
  "brandName": "BOSS",
  "name": "BOSS Sneaker 16",
  "type": "sneakers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-47.jpeg",
  "thumb": "assets/products/thumbs/shoe-47.jpeg"
 },
 {
  "id": 17,
  "brand": "prada",
  "brandName": "PRADA",
  "name": "Prada Sneaker 01",
  "type": "sneakers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-04.jpeg",
  "thumb": "assets/products/thumbs/shoe-04.jpeg"
 },
 {
  "id": 18,
  "brand": "prada",
  "brandName": "PRADA",
  "name": "Prada Sneaker 02",
  "type": "sneakers",
  "tag": "NEW ARRIVAL",
  "image": "assets/products/shoe-05.jpeg",
  "thumb": "assets/products/thumbs/shoe-05.jpeg"
 },
 {
  "id": 19,
  "brand": "prada",
  "brandName": "PRADA",
  "name": "Prada Sneaker 03",
  "type": "sneakers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-28.jpeg",
  "thumb": "assets/products/thumbs/shoe-28.jpeg"
 },
 {
  "id": 20,
  "brand": "prada",
  "brandName": "PRADA",
  "name": "Prada Sneaker 04",
  "type": "sneakers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-29.jpeg",
  "thumb": "assets/products/thumbs/shoe-29.jpeg"
 },
 {
  "id": 21,
  "brand": "prada",
  "brandName": "PRADA",
  "name": "Prada Sneaker 05",
  "type": "sneakers",
  "tag": "NEW ARRIVAL",
  "image": "assets/products/shoe-30.jpeg",
  "thumb": "assets/products/thumbs/shoe-30.jpeg"
 },
 {
  "id": 22,
  "brand": "prada",
  "brandName": "PRADA",
  "name": "Prada Sneaker 06",
  "type": "sneakers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-31.jpeg",
  "thumb": "assets/products/thumbs/shoe-31.jpeg"
 },
 {
  "id": 23,
  "brand": "prada",
  "brandName": "PRADA",
  "name": "Prada Sneaker 07",
  "type": "sneakers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-32.jpeg",
  "thumb": "assets/products/thumbs/shoe-32.jpeg"
 },
 {
  "id": 24,
  "brand": "dg",
  "brandName": "DOLCE & GABBANA",
  "name": "D&G Sneaker 01",
  "type": "sneakers",
  "tag": "NEW ARRIVAL",
  "image": "assets/products/shoe-06.jpeg",
  "thumb": "assets/products/thumbs/shoe-06.jpeg"
 },
 {
  "id": 25,
  "brand": "dg",
  "brandName": "DOLCE & GABBANA",
  "name": "D&G Sneaker 02",
  "type": "sneakers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-33.jpeg",
  "thumb": "assets/products/thumbs/shoe-33.jpeg"
 },
 {
  "id": 26,
  "brand": "dg",
  "brandName": "DOLCE & GABBANA",
  "name": "D&G Sneaker 03",
  "type": "sneakers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-34.jpeg",
  "thumb": "assets/products/thumbs/shoe-34.jpeg"
 },
 {
  "id": 27,
  "brand": "moncler",
  "brandName": "MONCLER",
  "name": "Moncler Sneaker 01",
  "type": "sneakers",
  "tag": "NEW ARRIVAL",
  "image": "assets/products/shoe-08.jpeg",
  "thumb": "assets/products/thumbs/shoe-08.jpeg"
 },
 {
  "id": 28,
  "brand": "moncler",
  "brandName": "MONCLER",
  "name": "Moncler Sneaker 02",
  "type": "sneakers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-38.jpeg",
  "thumb": "assets/products/thumbs/shoe-38.jpeg"
 },
 {
  "id": 29,
  "brand": "moncler",
  "brandName": "MONCLER",
  "name": "Moncler Sneaker 03",
  "type": "sneakers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-39.jpeg",
  "thumb": "assets/products/thumbs/shoe-39.jpeg"
 },
 {
  "id": 30,
  "brand": "moncler",
  "brandName": "MONCLER",
  "name": "Moncler Sneaker 04",
  "type": "sneakers",
  "tag": "NEW ARRIVAL",
  "image": "assets/products/shoe-40.jpeg",
  "thumb": "assets/products/thumbs/shoe-40.jpeg"
 },
 {
  "id": 31,
  "brand": "lv",
  "brandName": "LOUIS VUITTON",
  "name": "Louis Vuitton Sneaker 01",
  "type": "sneakers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-09.jpeg",
  "thumb": "assets/products/thumbs/shoe-09.jpeg"
 },
 {
  "id": 32,
  "brand": "lv",
  "brandName": "LOUIS VUITTON",
  "name": "Louis Vuitton Sneaker 02",
  "type": "sneakers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-41.jpeg",
  "thumb": "assets/products/thumbs/shoe-41.jpeg"
 },
 {
  "id": 33,
  "brand": "lv",
  "brandName": "LOUIS VUITTON",
  "name": "Louis Vuitton Sneaker 03",
  "type": "sneakers",
  "tag": "NEW ARRIVAL",
  "image": "assets/products/shoe-42.jpeg",
  "thumb": "assets/products/thumbs/shoe-42.jpeg"
 },
 {
  "id": 34,
  "brand": "santoni",
  "brandName": "SANTONI",
  "name": "Santoni Loafer 01",
  "type": "loafers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-10.jpeg",
  "thumb": "assets/products/thumbs/shoe-10.jpeg"
 },
 {
  "id": 35,
  "brand": "santoni",
  "brandName": "SANTONI",
  "name": "Santoni Loafer 02",
  "type": "loafers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-43.jpeg",
  "thumb": "assets/products/thumbs/shoe-43.jpeg"
 },
 {
  "id": 36,
  "brand": "santoni",
  "brandName": "SANTONI",
  "name": "Santoni Loafer 03",
  "type": "loafers",
  "tag": "NEW ARRIVAL",
  "image": "assets/products/shoe-44.jpeg",
  "thumb": "assets/products/thumbs/shoe-44.jpeg"
 },
 {
  "id": 37,
  "brand": "ysl",
  "brandName": "SAINT LAURENT",
  "name": "Saint Laurent Sneaker 01",
  "type": "sneakers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-11.jpeg",
  "thumb": "assets/products/thumbs/shoe-11.jpeg"
 },
 {
  "id": 38,
  "brand": "numeris",
  "brandName": "NUMERIŚ",
  "name": "Numeriś Sneaker 01",
  "type": "sneakers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-20.jpeg",
  "thumb": "assets/products/thumbs/shoe-20.jpeg"
 },
 {
  "id": 39,
  "brand": "numeris",
  "brandName": "NUMERIŚ",
  "name": "Numeriś Sneaker 02",
  "type": "sneakers",
  "tag": "NEW ARRIVAL",
  "image": "assets/products/shoe-21.jpeg",
  "thumb": "assets/products/thumbs/shoe-21.jpeg"
 },
 {
  "id": 40,
  "brand": "numeris",
  "brandName": "NUMERIŚ",
  "name": "Numeriś Sneaker 03",
  "type": "sneakers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-22.jpeg",
  "thumb": "assets/products/thumbs/shoe-22.jpeg"
 },
 {
  "id": 41,
  "brand": "numeris",
  "brandName": "NUMERIŚ",
  "name": "Numeriś Sneaker 04",
  "type": "sneakers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-23.jpeg",
  "thumb": "assets/products/thumbs/shoe-23.jpeg"
 },
 {
  "id": 42,
  "brand": "more",
  "brandName": "ELITE SELECTION",
  "name": "Elite Sneaker 01",
  "type": "sneakers",
  "tag": "NEW ARRIVAL",
  "image": "assets/products/shoe-16.jpeg",
  "thumb": "assets/products/thumbs/shoe-16.jpeg"
 },
 {
  "id": 43,
  "brand": "more",
  "brandName": "ELITE SELECTION",
  "name": "Elite Sneaker 02",
  "type": "sneakers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-17.jpeg",
  "thumb": "assets/products/thumbs/shoe-17.jpeg"
 },
 {
  "id": 44,
  "brand": "more",
  "brandName": "ELITE SELECTION",
  "name": "Elite Sneaker 03",
  "type": "sneakers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-18.jpeg",
  "thumb": "assets/products/thumbs/shoe-18.jpeg"
 },
 {
  "id": 45,
  "brand": "more",
  "brandName": "ELITE SELECTION",
  "name": "Elite Sneaker 04",
  "type": "sneakers",
  "tag": "NEW ARRIVAL",
  "image": "assets/products/shoe-19.jpeg",
  "thumb": "assets/products/thumbs/shoe-19.jpeg"
 },
 {
  "id": 46,
  "brand": "more",
  "brandName": "ELITE SELECTION",
  "name": "Elite Sneaker 05",
  "type": "sneakers",
  "tag": "ELITE PICK",
  "image": "assets/products/shoe-45.jpeg",
  "thumb": "assets/products/thumbs/shoe-45.jpeg"
 },
 {
  "id": 47,
  "brand": "more",
  "brandName": "ELITE SELECTION",
  "name": "Elite Sneaker 06",
  "type": "sneakers",
  "tag": "EVERYDAY STYLE",
  "image": "assets/products/shoe-46.jpeg",
  "thumb": "assets/products/thumbs/shoe-46.jpeg"
 }
];

let cart = [];
let currentBrand = null;
const grid = document.getElementById("brandProducts");
const searchGrid = document.getElementById("searchGrid");
const brandGrid = document.getElementById("brandGrid");
const brandView = document.getElementById("brandView");
const cartDrawer = document.getElementById("cartDrawer");
const backdrop = document.getElementById("drawerBackdrop");
const toast = document.getElementById("toast");
const lightbox = document.getElementById("lightbox");

function cardHTML(p){
  return `<article class="product-card">
    <div class="product-image" data-zoom="${p.id}"><span class="product-tag">${p.tag}</span><img src="${p.thumb}" alt="${p.name}" loading="lazy"></div>
    <div class="product-info"><h3>${p.name}</h3><p>${p.brandName}</p>
      <div class="product-actions"><span class="price-note">ASK FOR PRICE</span><button class="add-button" data-add="${p.id}">ADD TO BAG +</button></div>
    </div></article>`;
}
function renderBrands(){
  brandGrid.innerHTML = brands.map(b=>`
    <button class="brand-tile" data-brand="${b.key}" aria-label="Open ${b.name} shoes">
      <img src="${b.cover}" alt="${b.name} shoes" loading="lazy">
      <span class="tile-shade"></span>
      <span class="tile-text"><b>${b.name}</b><small>${b.blurb}</small><em>${b.count} ${b.count===1?"style":"styles"} <i>→</i></em></span>
    </button>`).join("");
}
function openBrand(key){
  currentBrand = key;
  const list = key==="all" ? products : products.filter(p=>p.brand===key);
  const b = brands.find(x=>x.key===key);
  document.getElementById("brandViewTitle").textContent = b ? b.name : "ALL STYLES";
  document.getElementById("brandViewCount").textContent = `${list.length} ${list.length===1?"style":"styles"} · tap a photo to enlarge`;
  grid.innerHTML = list.map(cardHTML).join("");
  brandView.classList.add("open");
  brandView.setAttribute("aria-hidden","false");
  brandView.scrollTop = 0;
  document.body.classList.add("no-scroll");
  if(!history.state || history.state.view!=="brand") history.pushState({view:"brand"},"");
}
function closeBrand(fromPop){
  if(!brandView.classList.contains("open")) return;
  brandView.classList.remove("open");
  brandView.setAttribute("aria-hidden","true");
  document.body.classList.remove("no-scroll");
  if(!fromPop && history.state && history.state.view==="brand") history.back();
}
function renderSearch(){
  const term = document.getElementById("searchInput").value.toLowerCase().trim();
  const wrap = document.getElementById("searchResults");
  if(!term){wrap.hidden=true;searchGrid.innerHTML="";return}
  const shown = products.filter(p => (p.name+" "+p.brandName+" "+p.type).toLowerCase().includes(term));
  wrap.hidden=false;
  document.getElementById("searchTitle").textContent = `${shown.length} result${shown.length===1?"":"s"} for “${document.getElementById("searchInput").value.trim()}”`;
  searchGrid.innerHTML = shown.length ? shown.map(cardHTML).join("") : `<p class="empty-cart">No styles match your search. Try a brand name like Boss or Prada.</p>`;
}
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(notify.t);notify.t=setTimeout(()=>toast.classList.remove("show"),2200)}
function updateCart(){
  document.getElementById("cartCount").textContent=cart.length;
  const holder=document.getElementById("cartItems");
  holder.innerHTML=cart.length ? cart.map((item,index)=>`<div class="cart-row"><img class="cart-thumb" src="${item.thumb}" alt=""><div class="cart-name"><b>${item.name}</b><small>Price confirmed on WhatsApp</small></div><button class="remove-item" data-remove="${index}">REMOVE</button></div>`).join("") : `<p class="empty-cart">Your bag is waiting for a great pair.</p>`;
}
function openCart(){cartDrawer.classList.add("open");backdrop.classList.add("show");cartDrawer.setAttribute("aria-hidden","false")}
function closeCart(){cartDrawer.classList.remove("open");backdrop.classList.remove("show");cartDrawer.setAttribute("aria-hidden","true")}
function handleProductClick(e){
  const add=e.target.closest("[data-add]");
  if(add){const item=products.find(p=>p.id===Number(add.dataset.add));cart.push(item);updateCart();notify(`${item.name} added to your bag`);return}
  const z=e.target.closest("[data-zoom]");
  if(z){const item=products.find(p=>p.id===Number(z.dataset.zoom));document.getElementById("lightboxImg").src=item.image;document.getElementById("lightboxImg").alt=item.name;document.getElementById("lightboxCap").textContent=item.name;lightbox.classList.add("show")}
}
brandGrid.addEventListener("click",e=>{const t=e.target.closest("[data-brand]");if(t)openBrand(t.dataset.brand)});
document.getElementById("viewAll").addEventListener("click",()=>openBrand("all"));
document.getElementById("brandBack").addEventListener("click",()=>closeBrand(false));
document.getElementById("brandBag").addEventListener("click",openCart);
window.addEventListener("popstate",()=>closeBrand(true));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(lightbox.classList.contains("show"))lightbox.classList.remove("show");else if(cartDrawer.classList.contains("open"))closeCart();else closeBrand(false)}});
lightbox.addEventListener("click",()=>lightbox.classList.remove("show"));
document.getElementById("searchInput").addEventListener("input",renderSearch);
grid.addEventListener("click",handleProductClick);
searchGrid.addEventListener("click",handleProductClick);
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;cart.splice(Number(b.dataset.remove),1);updateCart()});
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
backdrop.addEventListener("click",closeCart);
document.getElementById("checkoutButton").addEventListener("click",()=>{
  if(!cart.length){notify("Add a shoe to your bag first");return}
  const lines=cart.map((p,i)=>`${i+1}. ${p.name} (${p.image.split("/").pop()})`).join("\n");
  const message=`Hello ELITE GENTS, I would like to enquire/order:\n${lines}\n\nPlease confirm prices, available sizes and delivery options.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.getElementById("mainNav");const opened=nav.classList.toggle("show");document.getElementById("menuToggle").setAttribute("aria-expanded",String(opened))});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("show")));
document.getElementById("year").textContent=new Date().getFullYear();
renderBrands();updateCart();
