const App = (() => {
    // Holat (State)
    let _cars = JSON.parse(localStorage.getItem('qoqon_db')) || [];
    const _pass = "2007";

    // Elementlar
    const _grid = document.getElementById('car-grid');
    const _searchInput = document.getElementById('search-input');

    // UI Renderlash
    const _render = (data = _cars) => {
        if (!_grid) return;
        _grid.innerHTML = data.length ? data.map((car, index) => `
            <div class="car-card">
                <img src="${car.img}" class="card-img" onerror="this.src='https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600'">
                <div class="card-body">
                    <div class="card-price">${Number(car.price).toLocaleString()} $</div>
                    <h3 class="card-title">${car.model}</h3>
                    <p style="color: #8e8e93; font-size: 14px; margin-bottom: 20px;">${car.desc}</p>
                    <a href="tel:${car.phone}" class="btn-call">Qo'ng'iroq qilish</a>
                    <button class="btn-del" onclick="App.delete(${index})">O'chirish</button>
                </div>
            </div>
        `).join('') : `<p style="grid-column: 1/-1; text-align: center; opacity: 0.5;">Hech narsa topilmadi.</p>`;
    };

    // Public Metodlar
    return {
        init: () => _render(),
        search: () => {
            const query = _searchInput.value.toLowerCase();
            const filtered = _cars.filter(c => c.model.toLowerCase().includes(query));
            _render(filtered);
        },
        add: (car) => {
            _cars.push(car);
            localStorage.setItem('qoqon_db', JSON.stringify(_cars));
            window.location.href = 'index.html';
        },
        delete: (index) => {
            if (prompt("Admin parolini kiriting:") === _pass) {
                if (confirm("Ushbu e'lon o'chirilsinmi?")) {
                    _cars.splice(index, 1);
                    localStorage.setItem('qoqon_db', JSON.stringify(_cars));
                    _render();
                }
            } else { alert("Xato parol!"); }
        },
        checkAuth: () => {
            if (prompt("Maxfiy kirish:") !== _pass) window.location.href = 'index.html';
        }
    };
})();

document.addEventListener('DOMContentLoaded', App.init);