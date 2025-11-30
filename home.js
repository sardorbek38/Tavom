const menuData = [
    {
        id: 1,
        name: "Vegie Muffen",
        price: 16,
        description: "There are many things are needed to start the Fast Food Business.",
        rating: 4,
        image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500&h=400&fit=crop"
    },
    {
        id: 2,
        name: "Salads",
        price: 12,
        description: "There are many things are needed to start the Fast Food Business.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=400&fit=crop"
    },
    {
        id: 3,
        name: "Burger",
        price: 10,
        description: "There are many things are needed to start the Fast Food Business.",
        rating: 3,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop"
    },
    {
        id: 4,
        name: "Delmonico Steak dish",
        price: 14,
        description: "There are many things are needed to start the Fast Food Business.",
        rating: 2,
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&h=400&fit=crop"
    },
    {
        id: 5,
        name: "Egg Masala",
        price: 9,
        description: "There are many things are needed to start the Fast Food Business.",
        rating: 4,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&h=400&fit=crop"
    },
    {
        id: 6,
        name: "Peach Melba dish",
        price: 15,
        description: "There are many things are needed to start the Fast Food Business.",
        rating: 3,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=400&fit=crop"
    }
];

// Yulduzlarni yaratish funksiyasi
function createStars(rating) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
        stars += i < rating ? '⭐' : '☆';
    }
    return stars;
}

// Menyuni renderlar qilish
function renderMenu() {
    const menuGrid = document.getElementById('menuGrid');
    
    menuData.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="menu-image">
            <div class="menu-content">
                <div class="menu-header">
                    <h3 class="menu-title">${item.name}</h3>
                    <span class="menu-price">${item.price}$</span>
                </div>
                <p class="menu-description">${item.description}</p>
                <div class="menu-footer">
                    <button class="add-button" onclick="addToCart(${item.id})">+</button>
                    <div class="rating">${createStars(item.rating)}</div>
                </div>
            </div>
        `;
        menuGrid.appendChild(menuItem);
    });
}

// Savatga qo'shish funksiyasi
function addToCart(itemId) {
    const item = menuData.find(i => i.id === itemId);
    alert(`${item.name} savatga qo'shildi!`);
    console.log('Savatga qo\'shildi:', item);
    
    // Bu yerda savatga qo'shish logikasini qo'shishingiz mumkin
    // Masalan, localStorage ga saqlash yoki serverga yuborish
}

// Learn More tugmasi uchun event listener
document.addEventListener('DOMContentLoaded', function() {
    renderMenu();
    
    const learnMoreBtn = document.querySelector('.learn-more-btn');
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', function() {
            alert('Batafsil ma\'lumot uchun bizga murojaat qiling!');
        });
    }
});

// Qo'shimcha funksiyalar (kerak bo'lsa ishlatish mumkin)

// Narx bo'yicha saralash
function sortByPrice(ascending = true) {
    return menuData.sort((a, b) => ascending ? a.price - b.price : b.price - a.price);
}

// Reyting bo'yicha saralash
function sortByRating(ascending = false) {
    return menuData.sort((a, b) => ascending ? a.rating - b.rating : b.rating - a.rating);
}

// Qidirish funksiyasi
function searchMenu(searchTerm) {
    return menuData.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
}


//BU pasdagi Yozgan malumotlarni saqlaydigan mocAPI ishga tushiradigan kod bulib bu kod bulmasa malumotlar yozilgan papkalar kura olmaysiz


let ism = document.querySelector(".name");
let sendBtn = document.querySelector(".SendBtn");

sendBtn.addEventListener("click", () => {
    const newMaktab = {
        name: ism.value,
        isChecked: true,
    }

    fetch("https://692c3a61c829d464006ee3b1.mockapi.io/Random", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMaktab)
    })
    .then(response => response.json())
    .then(data => {
        alert("Malumotlar kiritildi");
    })
    .catch((error) => {
        alert("Nimadir xatolik bo'ldi jigar");
    })
});
