"use strict";

/* =========================================
   DATA WORKSHOP
========================================= */

const workshops = [
    {
        id: "WS001",
        title: "Graphic Design Fundamentals",
        category: "Dasar Desain",
        date: "2026-12-20",
        time: "09.00 – 15.00 WIB",
        location: "Creative Space, Jakarta",
        duration: "6 jam",
        mentor: "Huda Creative Team",
        regularPrice: 150000,
        vipPrice: 250000,
        quota: 30,
        description: "Pelajari dasar desain grafis, komposisi, warna, dan tipografi melalui praktik membuat poster kreatif.",
        art: "art-purple",
        letter: "G",
        schedule: [
            { time: "09.00", title: "Registrasi dan pembukaan", description: "Pengenalan peserta dan workshop." },
            { time: "09.30", title: "Dasar desain grafis", description: "Prinsip komposisi, warna, dan tipografi." },
            { time: "11.00", title: "Praktik desain poster", description: "Membuat karya desain bersama mentor." },
            { time: "13.00", title: "Review dan presentasi", description: "Evaluasi karya dan diskusi." },
            { time: "14.30", title: "Penutupan", description: "Pembagian sertifikat dan dokumentasi." }
        ]
    },
    {
        id: "WS002",
        title: "Creative Branding & Logo",
        category: "Branding",
        date: "2027-01-10",
        time: "09.00 – 15.00 WIB",
        location: "Creative Space, Jakarta",
        duration: "6 jam",
        mentor: "Huda Creative Team",
        regularPrice: 175000,
        vipPrice: 275000,
        quota: 25,
        description: "Bangun identitas visual brand mulai dari riset, konsep logo, hingga penerapan identitas merek.",
        art: "art-blue",
        letter: "B",
        schedule: [
            { time: "09.00", title: "Pembukaan dan pengantar branding", description: "Mengenal identitas visual sebuah brand." },
            { time: "10.00", title: "Riset dan konsep logo", description: "Menentukan karakter dan arah visual." },
            { time: "11.30", title: "Praktik desain logo", description: "Membuat logo berdasarkan konsep." },
            { time: "13.30", title: "Presentasi karya", description: "Review hasil desain bersama mentor." },
            { time: "14.30", title: "Penutupan", description: "Kesimpulan dan pembagian sertifikat." }
        ]
    },
    {
        id: "WS003",
        title: "Digital Illustration Basics",
        category: "Ilustrasi",
        date: "2027-01-24",
        time: "09.00 – 15.00 WIB",
        location: "Creative Space, Jakarta",
        duration: "6 jam",
        mentor: "Huda Creative Team",
        regularPrice: 175000,
        vipPrice: 275000,
        quota: 25,
        description: "Kembangkan karakter dan ilustrasi digital dengan teknik bentuk, warna, serta shading.",
        art: "art-orange",
        letter: "I",
        schedule: [
            { time: "09.00", title: "Pengenalan ilustrasi digital", description: "Mengenal alat dan teknik dasar." },
            { time: "10.00", title: "Bentuk dan sketsa", description: "Membangun objek dari bentuk sederhana." },
            { time: "11.30", title: "Warna dan shading", description: "Memberikan warna dan kedalaman." },
            { time: "13.30", title: "Praktik ilustrasi", description: "Membuat ilustrasi digital sederhana." },
            { time: "14.30", title: "Review dan penutupan", description: "Evaluasi karya dan sertifikat." }
        ]
    },
    {
        id: "WS004",
        title: "Social Media Design",
        category: "Konten Digital",
        date: "2027-02-07",
        time: "09.00 – 15.00 WIB",
        location: "Creative Space, Jakarta",
        duration: "6 jam",
        mentor: "Huda Creative Team",
        regularPrice: 150000,
        vipPrice: 250000,
        quota: 30,
        description: "Buat konten media sosial yang menarik dengan layout, warna, dan visual yang konsisten.",
        art: "art-green",
        letter: "S",
        schedule: [
            { time: "09.00", title: "Pengenalan konten visual", description: "Mengenal karakter konten media sosial." },
            { time: "10.00", title: "Layout dan hierarki", description: "Menyusun informasi secara menarik." },
            { time: "11.30", title: "Praktik desain konten", description: "Membuat desain untuk media sosial." },
            { time: "13.30", title: "Review desain", description: "Evaluasi dan perbaikan karya." },
            { time: "14.30", title: "Penutupan", description: "Kesimpulan dan sertifikat." }
        ]
    },
    {
        id: "WS005",
        title: "Typography & Visual Story",
        category: "Tipografi",
        date: "2027-02-21",
        time: "09.00 – 15.00 WIB",
        location: "Creative Space, Jakarta",
        duration: "6 jam",
        mentor: "Huda Creative Team",
        regularPrice: 175000,
        vipPrice: 275000,
        quota: 25,
        description: "Eksplorasi tipografi sebagai elemen visual untuk menyampaikan pesan dan cerita.",
        art: "art-pink",
        letter: "T",
        schedule: [
            { time: "09.00", title: "Dasar tipografi", description: "Mengenal karakter dan anatomi huruf." },
            { time: "10.00", title: "Font pairing", description: "Memilih dan memadukan jenis huruf." },
            { time: "11.30", title: "Tipografi eksperimental", description: "Mengeksplorasi bentuk dan komposisi." },
            { time: "13.30", title: "Praktik visual story", description: "Membuat desain berbasis tipografi." },
            { time: "14.30", title: "Review dan penutupan", description: "Evaluasi karya dan sertifikat." }
        ]
    },
    {
        id: "WS006",
        title: "Poster Design Masterclass",
        category: "Desain Poster",
        date: "2027-03-07",
        time: "09.00 – 15.00 WIB",
        location: "Creative Space, Jakarta",
        duration: "6 jam",
        mentor: "Huda Creative Team",
        regularPrice: 200000,
        vipPrice: 300000,
        quota: 20,
        description: "Pelajari proses membuat poster yang kuat secara visual, komunikatif, dan berkarakter.",
        art: "art-yellow",
        letter: "P",
        schedule: [
            { time: "09.00", title: "Analisis poster", description: "Mengenal elemen poster yang efektif." },
            { time: "10.00", title: "Konsep dan komposisi", description: "Menyusun ide dan hierarki visual." },
            { time: "11.30", title: "Praktik desain poster", description: "Membuat poster dari konsep sendiri." },
            { time: "13.30", title: "Review dan presentasi", description: "Mempresentasikan hasil karya." },
            { time: "14.30", title: "Penutupan", description: "Pembagian sertifikat dan dokumentasi." }
        ]
    }
];

const TICKET_PRICES = {
    regular: 150000,
    vip: 250000
};

const STORAGE_KEY = "hudaWorkshopRegistrations";

let latestRegistrationId = null;

/* =========================================
   FUNCTION UMUM
========================================= */

function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}

function formatDate(dateString) {
    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function getWorkshopById(id) {
    return workshops.find(function (workshop) {
        return workshop.id === id;
    });
}

function getRegistrations() {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error("Data LocalStorage tidak valid:", error);
        return [];
    }
}

function saveRegistrations(registrations) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
        return true;
    } catch (error) {
        console.error("Gagal menyimpan pendaftaran:", error);
        alert("Data tidak dapat disimpan. Periksa kapasitas penyimpanan browser.");
        return false;
    }
}

function createTicketNumber() {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();

    return "HW-" + timestamp + "-" + random;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

function getTicketPrice(category) {
    if (category === "vip") {
        return TICKET_PRICES.vip;
    } else {
        return TICKET_PRICES.regular;
    }
}

function getCategoryLabel(category) {
    switch (category) {
        case "vip":
            return "VIP";
        case "regular":
            return "Regular";
        default:
            return "Tidak diketahui";
    }
}

/* =========================================
   NAVIGASI
========================================= */

function initNavigation() {
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (!menuButton || !navLinks) return;

    menuButton.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.textContent = "☰";
        });
    });
}

/* =========================================
   BERANDA: DAFTAR WORKSHOP
========================================= */

function renderWorkshopCards(list) {
    const container = document.getElementById("workshopList");
    const message = document.getElementById("searchMessage");

    if (!container) return;

    container.innerHTML = "";

    if (list.length === 0) {
        if (message) message.classList.remove("hidden");
        return;
    }

    if (message) message.classList.add("hidden");

    list.forEach(function (workshop, index) {
        const card = document.createElement("article");

        card.className = "workshop-card";
        card.innerHTML = `
            <div class="workshop-art ${workshop.art}">
                <span class="art-letter">${workshop.letter}</span>
                <span class="art-number">HW—${String(index + 1).padStart(2, "0")}</span>
            </div>
            <div class="workshop-card-content">
                <div class="card-meta">
                    <span>${escapeHTML(workshop.category)}</span>
                    <span>◷ ${escapeHTML(workshop.duration)}</span>
                </div>
                <h3>${escapeHTML(workshop.title)}</h3>
                <p>${escapeHTML(workshop.description)}</p>
                <div class="card-bottom">
                    <div class="card-price">
                        <small>Mulai dari</small>
                        <strong>${formatRupiah(workshop.regularPrice)}</strong>
                    </div>
                    <a href="event.html?workshop=${encodeURIComponent(workshop.id)}" class="card-link">Detail ↗</a>
                </div>
            </div>
        `;

        container.appendChild(card);
    });
}

function initWorkshopSearch() {
    const searchInput = document.getElementById("searchWorkshop");

    if (!searchInput) return;

    renderWorkshopCards(workshops);

    // jQuery digunakan untuk pencarian workshop secara langsung.
    $("#searchWorkshop").on("input", function () {
        const keyword = $(this).val().toLowerCase().trim();

        const filteredWorkshops = workshops.filter(function (workshop) {
            return workshop.title.toLowerCase().includes(keyword) ||
                workshop.category.toLowerCase().includes(keyword) ||
                workshop.description.toLowerCase().includes(keyword);
        });

        renderWorkshopCards(filteredWorkshops);
    });
}

function renderHomeSchedule() {
    const container = document.getElementById("homeSchedule");

    if (!container) return;

    container.innerHTML = "";

    workshops.slice(0, 3).forEach(function (workshop) {
        const date = new Date(workshop.date + "T00:00:00");

        const item = document.createElement("article");
        item.className = "schedule-item";

        item.innerHTML = `
            <div class="schedule-date">
                <strong>${date.getDate()}</strong>
                <span>${date.toLocaleDateString("id-ID", { month: "short" }).toUpperCase()}</span>
            </div>
            <div>
                <h3>${escapeHTML(workshop.title)}</h3>
                <p>${escapeHTML(workshop.time)} · ${escapeHTML(workshop.location)}</p>
            </div>
            <a href="event.html?workshop=${encodeURIComponent(workshop.id)}" aria-label="Lihat detail workshop">↗</a>
        `;

        container.appendChild(item);
    });
}

/* =========================================
   HALAMAN DETAIL WORKSHOP
========================================= */

function initEventPage() {
    const timeline = document.getElementById("eventTimeline");

    if (!timeline) return;

    const params = new URLSearchParams(window.location.search);
    const selectedId = params.get("workshop");
    const workshop = getWorkshopById(selectedId) || workshops[0];

    const title = document.querySelector(".page-banner h1");
    const eyebrow = document.querySelector(".page-banner .eyebrow");
    const description = document.querySelector(".page-banner p");
    const eventTitle = document.querySelector(".event-description h2");

    if (title) {
        title.innerHTML = `${escapeHTML(workshop.title)}<br><span class="gradient-text">Mulai berkarya.</span>`;
    }

    if (eyebrow) {
        eyebrow.textContent = workshop.category;
    }

    if (description) {
        description.textContent = workshop.description;
    }

    if (eventTitle) {
        eventTitle.textContent = workshop.title;
    }

    const bookingPrice = document.getElementById("startingPrice");

    if (bookingPrice) {
        bookingPrice.textContent = formatRupiah(workshop.regularPrice);
    }

    const bookingCard = document.querySelector(".booking-card");

    if (bookingCard) {
        const info = bookingCard.querySelectorAll(".booking-info strong");

        if (info[0]) info[0].textContent = formatDate(workshop.date);
        if (info[1]) info[1].textContent = workshop.time;
        if (info[2]) info[2].textContent = workshop.location;
        if (info[3]) info[3].textContent = workshop.quota + " peserta / kelas";
    }

    const mentor = document.querySelector(".mentor-box strong");

    if (mentor) {
        mentor.textContent = workshop.mentor;
    }

    const eventDescription = document.querySelector(".event-description > p");

    if (eventDescription) {
        eventDescription.textContent = workshop.description;
    }

    timeline.innerHTML = "";

    workshop.schedule.forEach(function (item) {
        const row = document.createElement("div");
        row.className = "timeline-item";

        row.innerHTML = `
            <div class="timeline-time">${escapeHTML(item.time)}</div>
            <div class="timeline-marker"></div>
            <div>
                <strong>${escapeHTML(item.title)}</strong>
                <p>${escapeHTML(item.description)}</p>
            </div>
        `;

        timeline.appendChild(row);
    });

    const registerLink = document.querySelector(".booking-card .btn");

    if (registerLink) {
        registerLink.href = "pendaftaran.html?workshop=" + encodeURIComponent(workshop.id);
    }
}

/* =========================================
   PENDAFTARAN: FORM DAN HARGA
========================================= */

function initRegistrationPage() {
    const form = document.getElementById("registrationForm");

    if (!form) return;

    const workshopSelect = document.getElementById("workshopSelect");
    const categorySelect = document.getElementById("ticketCategory");
    const quantitySelect = document.getElementById("ticketQuantity");

    const params = new URLSearchParams(window.location.search);
    const selectedId = params.get("workshop");

    workshops.forEach(function (workshop) {
        const option = document.createElement("option");

        option.value = workshop.id;
        option.textContent = workshop.title;
        workshopSelect.appendChild(option);
    });

    if (selectedId && getWorkshopById(selectedId)) {
        workshopSelect.value = selectedId;
    }

    updatePriceSummary();

    workshopSelect.addEventListener("change", updatePriceSummary);
    categorySelect.addEventListener("change", updatePriceSummary);
    quantitySelect.addEventListener("change", updatePriceSummary);

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validateRegistrationForm()) return;

        showRegistrationSummary();
    });

    // Tombol konfirmasi pendaftaran.
document.getElementById("confirmRegistration").addEventListener(
    "click",
    confirmRegistration
);

// Tombol kembali dan tombol X.
document.getElementById("cancelModal").addEventListener(
    "click",
    closeConfirmationModal
);

document.getElementById("closeModal").addEventListener(
    "click",
    closeConfirmationModal
);

// Klik area luar modal untuk menutup.
document.getElementById("confirmationModal").addEventListener(
    "click",
    function (event) {
        if (event.target === this) {
            closeConfirmationModal();
        }
    }
);

// Tutup modal menggunakan tombol Escape.
document.addEventListener("keydown", function (event) {
    if (
        event.key === "Escape" &&
        document.getElementById("confirmationModal").classList.contains("active")
    ) {
        closeConfirmationModal();
    }
});

    document.getElementById("printTicket").addEventListener("click", function () {
        window.print();
    });

    document.getElementById("newRegistration").addEventListener("click", function () {
        resetRegistrationForm();
    }); 

    // Tombol Hapus Riwayat di halaman pendaftaran.
const clearHistoryButton = document.getElementById("clearHistory");

if (clearHistoryButton) {
    clearHistoryButton.addEventListener("click", openDeleteModal);
}

// Tombol Batal.
const cancelDeleteButton = document.getElementById("cancelDeleteModal");

if (cancelDeleteButton) {
    cancelDeleteButton.addEventListener("click", closeDeleteModal);
}

// Tombol X.
const closeDeleteButton = document.getElementById("closeDeleteModal");

if (closeDeleteButton) {
    closeDeleteButton.addEventListener("click", closeDeleteModal);
}

// Tombol merah Hapus Riwayat.
const confirmDeleteButton = document.getElementById("confirmDeleteHistory");

if (confirmDeleteButton) {
    confirmDeleteButton.addEventListener("click", confirmDeleteHistory);
}

// Klik area luar modal untuk menutup.
const deleteModal = document.getElementById("deleteModal");

if (deleteModal) {
    deleteModal.addEventListener("click", function (event) {
        if (event.target === deleteModal) {
            closeDeleteModal();
        }
    });
}

// Menutup modal menggunakan tombol Escape.
document.addEventListener("keydown", function (event) {
    const modal = document.getElementById("deleteModal");

    if (event.key === "Escape" && modal && modal.classList.contains("active")) {
        closeDeleteModal();
    }
});

    renderRegistrationHistory();
}

function updatePriceSummary() {
    const category = document.getElementById("ticketCategory");
    const quantity = document.getElementById("ticketQuantity");

    if (!category || !quantity) return;

    const price = getTicketPrice(category.value);
    const count = Number(quantity.value);
    const total = price * count;

    document.getElementById("unitPrice").textContent = formatRupiah(price);
    document.getElementById("quantityText").textContent = count + " tiket";
    document.getElementById("totalPrice").textContent = formatRupiah(total);
}

function setFieldError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);

    if (!field || !error) return;

    error.textContent = message;

    if (message) {
        field.classList.add("invalid");
        field.setAttribute("aria-invalid", "true");
    } else {
        field.classList.remove("invalid");
        field.removeAttribute("aria-invalid");
    }
}

function validateRegistrationForm() {
    let isValid = true;

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const whatsapp = document.getElementById("whatsapp").value.trim();
    const workshop = document.getElementById("workshopSelect").value;
    const agree = document.getElementById("agreeTerms").checked;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneDigits = whatsapp.replace(/\D/g, "");

    const nameError = name.length < 3
        ? "Nama lengkap minimal 3 karakter."
        : "";

    const emailError = !emailPattern.test(email)
        ? "Masukkan alamat email yang valid."
        : "";

    const whatsappError = phoneDigits.length < 10 || phoneDigits.length > 15
        ? "Nomor WhatsApp harus berisi 10–15 angka."
        : "";

    const workshopError = !getWorkshopById(workshop)
        ? "Silakan pilih workshop."
        : "";

    const termsError = !agree
        ? "Centang persetujuan sebelum melanjutkan."
        : "";

    setFieldError("fullName", "nameError", nameError);
    setFieldError("email", "emailError", emailError);
    setFieldError("whatsapp", "whatsappError", whatsappError);

    setFieldError("workshopSelect", "workshopError", workshopError);

    document.getElementById("termsError").textContent = termsError;

    if (nameError || emailError || whatsappError || workshopError || termsError) {
        isValid = false;
    }

    return isValid;
}

/* =========================================
   KONFIRMASI PENDAFTARAN
========================================= */

let pendingRegistration = null;

function showRegistrationSummary() {
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const whatsapp = document.getElementById("whatsapp").value.trim();

    const workshopId = document.getElementById("workshopSelect").value;
    const category = document.getElementById("ticketCategory").value;
    const quantity = Number(document.getElementById("ticketQuantity").value);

    const workshop = getWorkshopById(workshopId);

    if (!workshop) {
        alert("Workshop tidak ditemukan.");
        return;
    }

    const price = getTicketPrice(category);
    const total = price * quantity;

    pendingRegistration = {
        id: createTicketNumber(),
        name: name,
        email: email,
        whatsapp: whatsapp,
        workshopId: workshop.id,
        workshopTitle: workshop.title,
        category: category,
        categoryLabel: getCategoryLabel(category),
        quantity: quantity,
        unitPrice: price,
        total: total,
        date: workshop.date,
        time: workshop.time,
        location: workshop.location,
        status: "Terdaftar",
        createdAt: new Date().toISOString()
    };

    // Isi seluruh informasi modal.
    document.getElementById("modalName").textContent = name;
    document.getElementById("modalEmail").textContent = email;

    document.getElementById("modalAvatar").textContent =
        name.charAt(0).toUpperCase();

    document.getElementById("modalWorkshop").textContent =
        workshop.title;

    document.getElementById("modalDate").textContent =
        formatDate(workshop.date);

    document.getElementById("modalQuantity").textContent =
        quantity + " tiket";

    document.getElementById("modalCategory").textContent =
        "Tiket " + getCategoryLabel(category);

    document.getElementById("modalUnitPrice").textContent =
        formatRupiah(price);

    document.getElementById("modalPriceQuantity").textContent =
        quantity + " tiket";

    document.getElementById("modalTotal").textContent =
        formatRupiah(total);

    // Tampilkan modal.
    openConfirmationModal();
}

function openConfirmationModal() {
    const modal = document.getElementById("confirmationModal");

    if (!modal) return;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    document.getElementById("confirmRegistration").focus();
}

function closeConfirmationModal() {
    const modal = document.getElementById("confirmationModal");

    if (!modal) return;

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    pendingRegistration = null;
}

function confirmRegistration() {
    if (!pendingRegistration) return;

    const registration = pendingRegistration;

    // Simpan data ke LocalStorage.
    const registrations = getRegistrations();

    registrations.unshift(registration);

    if (!saveRegistrations(registrations)) return;

    latestRegistrationId = registration.id;

    // Tutup modal setelah data berhasil disimpan.
    closeConfirmationModal();

    // Tampilkan e-ticket.
    renderTicket(registration);

    document.getElementById("ticketResult").classList.remove("hidden");

    renderRegistrationHistory();

    document.getElementById("ticketResult").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function saveRegistration(registration) {
    const registrations = getRegistrations();

    registrations.unshift(registration);

    if (!saveRegistrations(registrations)) return;

    latestRegistrationId = registration.id;

    renderTicket(registration);
    renderRegistrationHistory();

    document.getElementById("ticketResult").classList.remove("hidden");

    document.getElementById("ticketResult").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

/* =========================================
   E-TICKET
========================================= */

function renderTicket(registration) {
    const output = document.getElementById("ticketOutput");

    if (!output) return;

    output.innerHTML = `
        <article class="e-ticket">
            <div class="ticket-top">
                <div class="ticket-brand">
                    <span>H</span>
                    Huda Workshop
                </div>
                <span class="ticket-status">✓ ${escapeHTML(registration.status)}</span>
            </div>

            <div class="ticket-main">
                <div class="ticket-details">
                    <div class="ticket-label">E-Ticket / ${escapeHTML(registration.categoryLabel)}</div>
                    <h3>${escapeHTML(registration.workshopTitle)}</h3>

                    <div class="ticket-data-grid">
                        <div>
                            <small>Nama peserta</small>
                            <strong>${escapeHTML(registration.name)}</strong>
                        </div>
                        <div>
                            <small>Email</small>
                            <strong>${escapeHTML(registration.email)}</strong>
                        </div>
                        <div>
                            <small>Tanggal workshop</small>
                            <strong>${escapeHTML(formatDate(registration.date))}</strong>
                        </div>
                        <div>
                            <small>Waktu</small>
                            <strong>${escapeHTML(registration.time)}</strong>
                        </div>
                        <div>
                            <small>Lokasi</small>
                            <strong>${escapeHTML(registration.location)}</strong>
                        </div>
                        <div>
                            <small>Jumlah tiket</small>
                            <strong>${registration.quantity} tiket</strong>
                        </div>
                    </div>
                </div>

                <div class="ticket-side">
                    <small>Nomor tiket unik</small>
                    <strong class="ticket-number">${escapeHTML(registration.id)}</strong>
                    <small>Kategori tiket</small>
                    <strong>${escapeHTML(registration.categoryLabel)}</strong>
                    <small>Total pembayaran</small>
                    <strong>${formatRupiah(registration.total)}</strong>
                </div>
            </div>

            <div class="ticket-bottom">
                <span>Huda Workshop · Creative Learning Experience</span>
                <span>STATUS: ${escapeHTML(registration.status.toUpperCase())}</span>
            </div>
        </article>
    `;
}

/* =========================================
   RIWAYAT PENDAFTARAN
========================================= */

function renderRegistrationHistory() {
    const container = document.getElementById("historyList");
    const empty = document.getElementById("historyEmpty");

    if (!container || !empty) return;

    const registrations = getRegistrations();

    container.innerHTML = "";

    if (registrations.length === 0) {
        empty.classList.remove("hidden");
        return;
    }

    empty.classList.add("hidden");

    registrations.forEach(function (registration) {
        const item = document.createElement("article");
        item.className = "history-item";

        item.innerHTML = `
            <div>
                <h3>${escapeHTML(registration.workshopTitle)}</h3>
                <p>${escapeHTML(registration.name)} · ${escapeHTML(registration.categoryLabel)}</p>
                <p>${escapeHTML(registration.id)} · ${escapeHTML(formatDate(registration.date))}</p>
            </div>
            <div>
                <strong>${formatRupiah(registration.total)}</strong>
                <p>${registration.quantity} tiket · ${escapeHTML(registration.status)}</p>
                <button type="button" data-ticket-id="${escapeHTML(registration.id)}">Lihat E-Ticket</button>
            </div>
        `;

        container.appendChild(item);
    });

    container.querySelectorAll("[data-ticket-id]").forEach(function (button) {
        button.addEventListener("click", function () {
            const id = button.dataset.ticketId;
            const registration = getRegistrations().find(function (item) {
                return item.id === id;
            });

            if (!registration) {
                alert("Data tiket tidak ditemukan.");
                return;
            }

            latestRegistrationId = registration.id;
            renderTicket(registration);

            document.getElementById("ticketResult").classList.remove("hidden");

            document.getElementById("ticketResult").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });
}


function resetRegistrationForm() {
    const form = document.getElementById("registrationForm");

    form.reset();

    document.querySelectorAll(".field-error").forEach(function (field) {
        field.textContent = "";
    });

    document.querySelectorAll(".invalid").forEach(function (field) {
        field.classList.remove("invalid");
    });

    document.getElementById("ticketResult").classList.add("hidden");

    updatePriceSummary();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* =========================================
   FUNGSI SEMUA FITUR
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    initNavigation();

    initWorkshopSearch();
    renderHomeSchedule();

    initEventPage();
    initRegistrationPage();
});

/* =========================================
   CUSTOM DELETE HISTORY MODAL
========================================= */

// Membuka modal hapus riwayat.
function openDeleteModal() {
    const modal = document.getElementById("deleteModal");

    if (!modal) return;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    const confirmButton = document.getElementById("confirmDeleteHistory");

    if (confirmButton) {
        confirmButton.focus();
    }
}

// Menutup modal hapus riwayat.
function closeDeleteModal() {
    const modal = document.getElementById("deleteModal");

    if (!modal) return;

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
}

// Menghapus seluruh riwayat setelah dikonfirmasi.
function confirmDeleteHistory() {
    const registrations = getRegistrations();

    // Jika tidak ada riwayat, cukup tutup modal.
    if (registrations.length === 0) {
        closeDeleteModal();
        return;
    }

    // Hapus data pendaftaran dari LocalStorage.
    localStorage.removeItem(STORAGE_KEY);

    // Reset data tiket yang sedang ditampilkan.
    latestRegistrationId = null;

    const ticketResult = document.getElementById("ticketResult");

    if (ticketResult) {
        ticketResult.classList.add("hidden");
    }

    // Tutup modal dan perbarui daftar riwayat.
    closeDeleteModal();
    renderRegistrationHistory();
}