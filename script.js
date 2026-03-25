// 1. Firebase Modullarini yuklash (CDN orqali brauzer uchun)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

// 2. Sening Firebase Configing (Tayyor holatda)
const firebaseConfig = {
    apiKey: "AIzaSyDkZi0I1vS-GU1IQbAbBSPtLUtdx6Wvh6w",
    authDomain: "qoqon-avto.firebaseapp.com",
    projectId: "qoqon-avto",
    storageBucket: "qoqon-avto.firebasestorage.app",
    messagingSenderId: "1097623802383",
    appId: "1:1097623802383:web:15d8479e8a9dddeeaf097a",
    measurementId: "G-VC495Q0KGL",
    databaseURL: "https://qoqon-avto-default-rtdb.firebaseio.com" // Realtime Database manzili
};

// 3. Initialization
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const carRef = ref(db, 'cars');

const ADMIN_PASS = "2007";

// --- GLOBAL FUNKSIYALAR (HTMLdan chaqirish uchun) ---

// MASHINALARNI CHIQARISH (INDEX.HTML UCHUN)
window.renderCars = () => {
    const grid = document.getElementById('car-grid');
    if (!grid) return;

    onValue(carRef, (snapshot) => {
        const data = snapshot.val();
        grid.innerHTML = ""; 

        if (!data) {
            grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; opacity: 0.5;">Hozircha e'lonlar yo'q...</p>`;
            return;
        }

        Object.keys(data).reverse().forEach((id) => {
            const car = data[id];
            grid.innerHTML += `
                <div class="car-card">
                    <img src="${car.img}" class="card-img" onerror="this.src='https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800'">
                    <div class="card-body">
                        <div class="card-price">${Number(car.price).toLocaleString()} $</div>
                        <h3 class="card-title">${car.model}</h3>
                        <p style="color: #8e8e93; font-size: 14px; margin-bottom: 20px;">${car.desc}</p>
                        <a href="tel:${car.phone}" class="btn-call">Qo'ng'iroq qilish</a>
                        <button class="btn-del" onclick="window.deleteCar('${id}')">O'chirish</button>
                    </div>
                </div>
            `;
        });
    });
};

// MASHINA QO'SHISH (ADMIN.HTML UCHUN)
window.addCar = () => {
    const model = document.getElementById('m-model').value;
    const price = document.getElementById('m-price').value;
    const img = document.getElementById('m-img').value;
    const phone = document.getElementById('m-phone').value;
    const desc = document.getElementById('m-desc').value;

    if (model && price && img && phone && desc) {
        const newCar = { model, price, img, phone, desc, date: Date.now() };
        push(carRef, newCar).then(() => {
            alert("E'lon barcha foydalanuvchilarga yuborildi!");
            window.location.href = 'index.html';
        }).catch(err => alert("Xatolik: " + err.message));
    } else {
        alert("Iltimos, barcha maydonlarni to'ldiring!");
    }
};

// O'CHIRISH (FAQAT ADMIN)
window.deleteCar = (id) => {
    const pass = prompt("Ushbu e'lonni o'chirish uchun parolni kiriting:");
    if (pass === ADMIN_PASS) {
        if(confirm("E'lon butunlay o'chirilsinmi?")) {
            remove(ref(db, `cars/${id}`));
        }
    } else {
        alert("Parol xato!");
    }
};

// ADMIN PANELNI HIMOYA QILISH
window.checkAuth = () => {
    const pass = prompt("Admin Panelga kirish uchun parolni kiriting:");
    if (pass !== ADMIN_PASS) {
        alert("Kirish taqiqlangan!");
        window.location.href = 'index.html';
    }
};

// Ishga tushirish
if (document.getElementById('car-grid')) {
    window.renderCars();
}