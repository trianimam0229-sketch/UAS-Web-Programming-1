const API_URL = 'http://localhost:3000/api/articles';
let articles = []; 
const listContainer = document.getElementById('article-list');
const form = document.getElementById('article-form');

// ==========================================
// 1. INISIALISASI MAP LOCATION (LEAFLET)
// ==========================================
// Kordinat Banyumas, Jawa Tengah
const map = L.map('map').setView([-7.5132, 109.2940], 11);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

L.marker([-7.5132, 109.2940]).addTo(map)
    .bindPopup('<b>Lokasi Trian</b><br>Banyumas, Jawa Tengah.')
    .openPopup();

// ==========================================
// 2. SERVICE WORKER & PUSH NOTIFICATION API
// ==========================================
if ('serviceWorker' in navigator && 'Notification' in window) {
    navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('Service Worker Terdaftar!', reg.scope))
        .catch(err => console.error('Gagal daftar Service Worker', err));
}

document.getElementById('btn-notify').addEventListener('click', () => {
    Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
            alert("Notifikasi diizinkan! Anda akan menerima peringatan desktop.");
            navigator.serviceWorker.ready.then(reg => {
                reg.showNotification('Notifikasi Aktif', {
                    body: 'Terima kasih, notifikasi website Trian sudah aktif!',
                    icon: 'https://via.placeholder.com/150'
                });
            });
        } else {
            alert("Izin notifikasi ditolak.");
        }
    });
});

// ==========================================
// 3. LOGIKA CRUD CMS (TETAP SAMA)
// ==========================================
async function fetchArticles() {
    try {
        const response = await fetch(API_URL);
        articles = await response.json();
        render();
    } catch (error) { console.error('Error:', error); }
}

function render() {
    if (!listContainer) return;
    listContainer.innerHTML = "";
    if (articles.length === 0) {
        listContainer.innerHTML = "<tr><td colspan='4' style='text-align:center;'>Belum ada artikel.</td></tr>";
        return;
    }
    articles.forEach((art) => {
        const mediaEl = art.image 
            ? `<img src="http://localhost:3000/uploads/${art.image}" style="width:65px; height:45px; object-fit:cover; border-radius:4px;">`
            : `<span style="font-size:11px; color:#999;">No Media</span>`;
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${mediaEl}</td>
            <td><strong>${art.title}</strong><br><small style="color:#666;">Oleh: ${art.author}</small></td>
            <td>${art.category}</td>
            <td>
                <button onclick="edit(${art.id})" style="background:#ffc107; padding:6px; cursor:pointer;">Edit</button>
                <button onclick="removeArticle(${art.id})" style="background:#dc3545; color:white; padding:6px; cursor:pointer;">Hapus</button>
            </td>
        `;
        listContainer.appendChild(tr);
    });
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('article-id').value;
    const title = document.getElementById('art-title').value;
    const author = document.getElementById('art-author').value;
    const category = document.getElementById('art-category').value;
    const content = document.getElementById('art-content').value;
    const imageFile = document.getElementById('art-image').files[0];
    const date = new Date().toLocaleDateString('id-ID');

    if (!title || !author || !category || !content) { alert("Isi semua bidang teks!"); return; }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('author', author);
    formData.append('category', category);
    formData.append('content', content);
    formData.append('date', date);
    if (imageFile) formData.append('image', imageFile);

    try {
        if (id) {
            await fetch(`${API_URL}/${id}`, { method: 'PUT', body: formData });
        } else {
            await fetch(API_URL, { method: 'POST', body: formData });
            // TRIGGER NOTIFIKASI JIKA ARTIKEL BARU DIBUAT (Nilai Plus!)
            if (Notification.permission === 'granted') {
                navigator.serviceWorker.ready.then(reg => {
                    reg.showNotification('Berhasil Rilis!', {
                        body: `Artikel "${title}" berhasil dipublikasikan.`,
                    });
                });
            }
        }
        await fetchArticles();
        form.reset();
        document.getElementById('article-id').value = "";
        window.location.hash = "home";
    } catch (error) { alert('Gagal mengirim data.'); }
});

window.removeArticle = async (id) => { if (confirm("Hapus artikel?")) { await fetch(`${API_URL}/${id}`, { method: 'DELETE' }); fetchArticles(); } };
window.edit = (id) => {
    const art = articles.find(a => a.id === id);
    if(art) {
        document.getElementById('article-id').value = art.id;
        document.getElementById('art-title').value = art.title;
        document.getElementById('art-author').value = art.author;
        document.getElementById('art-category').value = art.category;
        document.getElementById('art-content').value = art.content;
        window.location.hash = "cms";
    }
};

document.querySelector('.btn-cancel').addEventListener('click', () => { form.reset(); });
fetchArticles();