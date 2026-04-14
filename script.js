const scheduleData = {
    0: [ // Minggu (Sunday)
        { subject: "Fiqih", timeStart: "07:00", timeEnd: "08:20", teacher: "Nur Kholis S.Th.I, M.Ag", room: "-" },
        { subject: "QURHAD", timeStart: "08:20", timeEnd: "09:40", teacher: "Zakhiru Rahma Zaha, S.Hum M.Pd.I", room: "-" },
        { subject: "Istirahat", timeStart: "09:40", timeEnd: "10:00", teacher: "-", room: "-" },
        { subject: "Tahfidz", timeStart: "10:00", timeEnd: "11:20", teacher: "Roisul Umam Firnanda Alfahmi, S.Pd", room: "-" },
        { subject: "Biologi", timeStart: "11:20", timeEnd: "12:40", teacher: "Ir. Siti Muzayanah, M.Pd", room: "-" }
    ],
    1: [ // Senin (Monday)
        { subject: "Kimia", timeStart: "07:00", timeEnd: "08:20", teacher: "Rifa'ul Ummah, S.Pd", room: "-" },
        { subject: "MTK", timeStart: "08:20", timeEnd: "09:40", teacher: "Siswi Dwi Wahyuni, S.Si", room: "-" },
        { subject: "Istirahat", timeStart: "09:40", timeEnd: "10:00", teacher: "-", room: "-" },
        { subject: "B. Indonesia", timeStart: "10:00", timeEnd: "11:20", teacher: "Wahidul Qohar, S.Pd", room: "-" },
        { subject: "B. Inggris", timeStart: "11:20", timeEnd: "12:40", teacher: "Wan Aini Nur Adidatin S.Pd", room: "-" }
    ],
    2: [ // Selasa (Tuesday)
        { subject: "Tahfidz", timeStart: "07:00", timeEnd: "08:20", teacher: "Roisul Umam Firnanda Alfahmi, S.Pd", room: "-" },
        { subject: "SBK", timeStart: "08:20", timeEnd: "09:00", teacher: "Mukaromah, S.Pd.I", room: "-" },
        { subject: "PKWU", timeStart: "09:00", timeEnd: "09:40", teacher: "Nazihatul Adilah, S.Pd", room: "-" },
        { subject: "Istirahat", timeStart: "09:40", timeEnd: "10:00", teacher: "-", room: "-" },
        { subject: "Informatika", timeStart: "10:00", timeEnd: "11:20", teacher: "Aqil Aziz, S.Pd.I", room: "-" },
        { subject: "Nahwu", timeStart: "11:20", timeEnd: "12:00", teacher: "Lathifatun Najah, S.Pd", room: "-" },
        { subject: "Fisika", timeStart: "12:00", timeEnd: "12:40", teacher: "Ika Jauharini, S.Si", room: "-" }
    ],
    3: [ // Rabu (Wednesday)
        { subject: "Aqidah Akhlak", timeStart: "07:00", timeEnd: "08:20", teacher: "Nur Hidayati S.Pd, M.Pd", room: "-" },
        { subject: "PPKN", timeStart: "08:20", timeEnd: "09:40", teacher: "-(Belum Ditemukan)", room: "-" },
        { subject: "Istirahat", timeStart: "09:40", timeEnd: "10:00", teacher: "-", room: "-" },
        { subject: "Tahfidz", timeStart: "10:00", timeEnd: "11:20", teacher: "Roisul Umam Firnanda Alfahmi, S.Pd", room: "-" },
        { subject: "MTK Lanjutan", timeStart: "11:20", timeEnd: "12:40", teacher: "Purwanto, S.Pd, M.Pd", room: "-" }
    ],
    4: [ // Kamis (Thursday)
        { subject: "B. Arab", timeStart: "07:00", timeEnd: "08:20", teacher: "Nur Fazlinawati, S.Ag", room: "-" },
        { subject: "Sejarah Indonesia", timeStart: "08:20", timeEnd: "09:40", teacher: "Titik Andriyani, S.Sos", room: "-" },
        { subject: "Istirahat", timeStart: "09:40", timeEnd: "10:00", teacher: "-", room: "-" },
        { subject: "Informatika", timeStart: "10:00", timeEnd: "11:20", teacher: "Aqil Aziz, S.Pd.I", room: "-" },
        { subject: "SKI", timeStart: "11:20", timeEnd: "12:40", teacher: "Yuliana, S.Ag", room: "-" }
    ],
    5: [], // Jumat (Friday) - Libur
    6: [ // Sabtu (Saturday)
        { subject: "Upacara", timeStart: "07:00", timeEnd: "07:40", teacher: "-", room: "-" },
        { subject: "Shorof", timeStart: "07:40", timeEnd: "08:20", teacher: "Nailul Khoir S.Pd", room: "-" },
        { subject: "KMD", timeStart: "08:20", timeEnd: "09:00", teacher: "Nur Hidayati S.Pd, M.Pd", room: "-" },
        { subject: "PJOK", timeStart: "09:00", timeEnd: "09:40", teacher: "Muhammad Azham Dzulkifli, S.Pd", room: "-" },
        { subject: "Istirahat", timeStart: "09:40", timeEnd: "10:00", teacher: "-", room: "-" },
        { subject: "PJOK", timeStart: "10:00", timeEnd: "10:40", teacher: "Muhammad Azham Dzulkifli, S.Pd", room: "-" },
        { subject: "Ilmu Faraidh", timeStart: "10:40", timeEnd: "11:20", teacher: "Hayatun Nufus", room: "-" },
        { subject: "Fisika", timeStart: "11:20", timeEnd: "12:00", teacher: "Ika Jauharini, S.Si", room: "-" },
        { subject: "BK", timeStart: "12:00", timeEnd: "12:40", teacher: "Emma Juwita Sari S.Sos.I", room: "-" }
    ]
};

const daysName = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const monthsName = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

// Elements
const dateElement = document.getElementById('live-date');
const clockElement = document.getElementById('live-clock');
const todayContainer = document.getElementById('today-classes-container');
const weekContainer = document.getElementById('week-classes-container');
const currentDayLabel = document.getElementById('current-day-label');
const currentStatusText = document.getElementById('current-status-text');
const tabBtns = document.querySelectorAll('.tab-btn');
const viewSections = document.querySelectorAll('.view-section');

// Tab logic
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons and sections
        tabBtns.forEach(b => b.classList.remove('active'));
        viewSections.forEach(s => s.classList.remove('active'));

        // Add active class to clicked button and target section
        btn.classList.add('active');
        const targetId = btn.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    });
});

// Clock Logic
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    clockElement.textContent = `${hours}:${minutes}:${seconds}`;
    
    if (dateElement) {
        const day = now.getDate();
        const month = monthsName[now.getMonth()];
        const year = now.getFullYear();
        dateElement.textContent = `${day} ${month} ${year}`;
    }

    return now;
}

// Convert time "HH:MM" to minutes for easy comparison
function timeToMinutes(timeStr) {
    const [hours, mins] = timeStr.split(':').map(Number);
    return hours * 60 + mins;
}

// Create Class Card HTML
function createClassCard(cls, isToday = false, currentTimeMinutes = 0) {
    let cardStateClass = '';
    let badgeHtml = '';

    if (isToday) {
        const startMins = timeToMinutes(cls.timeStart);
        const endMins = timeToMinutes(cls.timeEnd);

        if (currentTimeMinutes >= startMins && currentTimeMinutes < endMins) {
            cardStateClass = 'active-class';
            badgeHtml = '<span class="badge now">Sedang Berlangsung</span>';
        } else if (currentTimeMinutes >= endMins) {
            cardStateClass = 'passed-class';
        }
    }

    return `
        <div class="class-card ${cardStateClass}">
            <div class="card-header">
                <div class="time">
                    ⏱ ${cls.timeStart} - ${cls.timeEnd}
                </div>
                ${badgeHtml}
            </div>
            <h3 class="subject">${cls.subject}</h3>
            <div class="teacher">
                👨‍🏫 ${cls.teacher}
            </div>
            ${cls.room !== '-' ? `<div class="room">📍 ${cls.room}</div>` : ''}
        </div>
    `;
}

// Render Today's Classes
function renderTodayClasses(now) {
    const dayIndex = now.getDay();
    const todayData = scheduleData[dayIndex];

    currentDayLabel.textContent = daysName[dayIndex];

    if (!todayData || todayData.length === 0) {
        todayContainer.innerHTML = '<div class="class-card"><h3 class="subject">Tidak ada jadwal untuk hari ini! 🎉</h3></div>';
        currentStatusText.textContent = "Waktunya bersantai.";
        return;
    }

    const currentMins = now.getHours() * 60 + now.getMinutes();

    // Check if school is over
    const lastClassEnd = timeToMinutes(todayData[todayData.length - 1].timeEnd);
    if (currentMins >= lastClassEnd) {
        currentStatusText.textContent = "Semua kelas selesai untuk hari ini!";
    } else {
        currentStatusText.textContent = "Jadwal kamu sedang berjalan.";
    }

    let html = '';
    todayData.forEach(cls => {
        html += createClassCard(cls, true, currentMins);
    });

    todayContainer.innerHTML = html;
}

// Render All Weekly Classes
function renderWeeklyClasses() {
    let html = '';
    // Urutan tampilan mingguan: Sabtu, Minggu, Senin, Selasa, Rabu, Kamis, Jumat
    const displayOrder = [6, 0, 1, 2, 3, 4, 5];

    displayOrder.forEach(dIndex => {
        const dayClasses = scheduleData[dIndex];

        html += `<div class="day-section">
                    <h3>${daysName[dIndex]}</h3>
                    <div class="cards-container">`;

        if (dayClasses && dayClasses.length > 0) {
            dayClasses.forEach(cls => {
                html += createClassCard(cls, false, 0);
            });
        } else {
            // Tampilkan state Libur untuk hari yang tidak ada kelas (misalnya Jumat)
            html += `<div class="class-card">
                        <h3 class="subject" style="color: var(--secondary);">Libur (Tidak ada KBM) 🎉</h3>
                     </div>`;
        }

        html += `   </div>
                  </div>`;
    });

    weekContainer.innerHTML = html;
}

// Init
function init() {
    const now = updateClock();
    setInterval(updateClock, 1000);

    renderTodayClasses(now);
    renderWeeklyClasses();

    // Periodically update today view to refresh "active" class states
    setInterval(() => {
        renderTodayClasses(new Date());
    }, 60000); // Check every minute
}

init();
