// দোকানের WhatsApp নম্বরটি country code-সহ লিখুন, + চিহ্ন ছাড়া। উদাহরণ: 919876543210
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

const products = [
 {id:1,name:"Golden Bloom Earrings",category:"earrings",price:399,image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80"},
 {id:2,name:"Classic Pearl Drops",category:"earrings",price:449,image:"https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=700&q=80"},
 {id:3,name:"Everyday Layered Necklace",category:"necklaces",price:599,image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80"},
 {id:4,name:"Minimal Charm Pendant",category:"necklaces",price:499,image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80"},
 {id:5,name:"Golden Glow Bracelet",category:"bracelets",price:349,image:"https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=80"},
 {id:6,name:"Everyday Stack Bracelet",category:"bracelets",price:429,image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=80"},
 {id:7,name:"Dainty Sparkle Ring",category:"rings",price:299,image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=80"},
 {id:8,name:"Classic Statement Ring",category:"rings",price:379,image:"https://images.unsplash.com/photo-1603561596112-0a132b757442?auto=format&fit=crop&w=700&q=80"}
];
let cart=[];
const money=n=>"₹"+n.toLocaleString("en-IN");
const grid=document.getElementById("productGrid");
function renderProducts(filter="all"){
 grid.innerHTML=products.filter(p=>filter==="all"||p.category===filter).map(p=>`
 <article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
 <div class="product-info"><div class="product-category">${p.category}</div><h3>${p.name}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" onclick="addToCart(${p.id})">+ Add to bag</button></div></div></article>`).join("");
}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({...products.find(p=>p.id===id),qty:1});renderCart();document.body.classList.add("cart-open")}
function removeItem(id){cart=cart.filter(x=>x.id!==id);renderCart()}
function renderCart(){
 document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-row"><div><b>${x.name}</b><br>${x.qty} × ${money(x.price)}</div><div>${money(x.qty*x.price)}<br><button onclick="removeItem(${x.id})">Remove</button></div></div>`).join(""):'<p class="empty-cart">Your bag is waiting to sparkle.</p>';
 document.getElementById("cartTotal").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0));
}
function openCart(){document.body.classList.add("cart-open")}function closeCart(){document.body.classList.remove("cart-open")}
document.getElementById("cartToggle").onclick=openCart;document.getElementById("cartClose").onclick=closeCart;document.getElementById("cartBackdrop").onclick=closeCart;
document.getElementById("filters").addEventListener("click",e=>{if(e.target.matches(".filter")){document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));e.target.classList.add("active");renderProducts(e.target.dataset.filter)}});
document.getElementById("checkout").onclick=()=>{
 if(!cart.length){alert("আপনার ব্যাগে এখনও কোনো পণ্য নেই।");return}
 if(WHATSAPP_NUMBER.includes("X")){alert("অর্ডার চালু করতে script.js ফাইলে WHATSAPP_NUMBER-এর জায়গায় আপনার WhatsApp নম্বর বসান।");return}
 const lines=cart.map(x=>`${x.name} — ${x.qty} × ${money(x.price)}`).join("\n");
 const total=cart.reduce((s,x)=>s+x.price*x.qty,0);
 const msg=`Hello The Dazzle Online! I would like to place an order:\n${lines}\nSubtotal: ${money(total)}\nPlease confirm availability, delivery charge and payment details.`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank");
};
document.getElementById("contactButton").onclick=e=>{e.preventDefault();if(WHATSAPP_NUMBER.includes("X"))alert("আপনার WhatsApp নম্বর বসানোর পর এই বাটনটি কাজ করবে।");else window.open(`https://wa.me/${WHATSAPP_NUMBER}`,"_blank")};
document.getElementById("year").textContent=new Date().getFullYear();renderProducts();
