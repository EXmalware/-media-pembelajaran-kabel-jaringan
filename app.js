// Apps Script Web App URL - Ganti dengan URL deployment Anda
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwot_3EUtLYMQgky7dCVMUumYTZQbLjn9XzVg5cZrzmAH1zph2o4vK3P6X84sYxkBrH/exec';

// State Management
let allStudents = [];
let filteredStudents = [];
let currentView = 'tiles'; // 'tiles' or 'table'
let selectedClass = null;
let classCounts = {};

// DOM Elements
const loadingScreen = document.getElementById('loadingScreen');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearch');
const refreshBtn = document.getElementById('refreshBtn');
const tableBody = document.getElementById('tableBody');
const emptyState = document.getElementById('emptyState');
const errorState = document.getElementById('errorState');
const errorMessage = document.getElementById('errorMessage');
const totalStudentsEl = document.getElementById('totalStudents');
const displayedStudentsEl = document.getElementById('displayedStudents');

// Metro UI Elements
const tilesSection = document.getElementById('tilesSection');
const tableSection = document.getElementById('tableSection');
const searchSection = document.getElementById('searchSection');
const tilesContainer = document.getElementById('tilesContainer');
const backBtn = document.getElementById('backBtn');
const selectedClassNameEl = document.getElementById('selectedClassName');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    searchInput.addEventListener('input', handleSearch);
    clearSearchBtn.addEventListener('click', clearSearch);
    refreshBtn.addEventListener('click', handleRefresh);
    backBtn.addEventListener('click', showClassTiles);
}

// Load Data from Apps Script API
async function loadData() {
    try {
        showLoading(true);
        hideError();

        const url = `${APPS_SCRIPT_URL}?action=getStudentData`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || 'Gagal memuat data');
        }

        // Parse the data
        allStudents = result.data.map((student, index) => ({
            id: index + 1,
            nis: student.nis,
            nama: student.nama,
            rombel: student.rombel,
            jenisKelamin: student.jenisKelamin
        }));

        // Calculate class counts
        calculateClassCounts();

        // Update stats
        updateStats();

        // Render class tiles (initial view)
        renderClassTiles();

        // Hide loading screen
        setTimeout(() => {
            showLoading(false);
        }, 500);

    } catch (error) {
        console.error('Error loading data:', error);
        showError(error.message);
        showLoading(false);
    }
}

// Show/Hide Loading Screen
function showLoading(show) {
    if (show) {
        loadingScreen.classList.remove('hidden');
    } else {
        loadingScreen.classList.add('hidden');
    }
}

// Show Error State
function showError(message) {
    errorMessage.textContent = message;
    errorState.style.display = 'block';
    tilesSection.style.display = 'none';
    tableSection.style.display = 'none';
}

// Hide Error State
function hideError() {
    errorState.style.display = 'none';
}

// Calculate class counts
function calculateClassCounts() {
    classCounts = {};
    allStudents.forEach(student => {
        const className = student.rombel;
        if (className) {
            classCounts[className] = (classCounts[className] || 0) + 1;
        }
    });
}

// Render Class Tiles (Metro UI)
function renderClassTiles() {
    tilesContainer.innerHTML = '';

    const classes = Object.keys(classCounts).sort();

    if (classes.length === 0) {
        tilesContainer.innerHTML = '<p style="text-align: center; color: var(--text-muted); grid-column: 1/-1;">Tidak ada data kelas</p>';
        return;
    }

    classes.forEach((className, index) => {
        const tile = document.createElement('div');
        tile.className = 'class-tile';
        tile.style.animationDelay = `${index * 0.1}s`;

        tile.innerHTML = `
            <div class="tile-content">
                <div class="tile-icon">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <div class="tile-class-name">${escapeHtml(className)}</div>
                <div class="tile-student-count">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    ${classCounts[className]} siswa
                </div>
            </div>
            <div class="tile-count-number">${classCounts[className]}</div>
        `;

        tile.addEventListener('click', () => handleTileClick(className));
        tilesContainer.appendChild(tile);
    });
}

// Handle Tile Click
function handleTileClick(className) {
    selectedClass = className;
    showTableView(className);
}

// Show Class Tiles View
function showClassTiles() {
    currentView = 'tiles';
    selectedClass = null;

    tilesSection.style.display = 'block';
    tableSection.style.display = 'none';
    searchSection.style.display = 'none';

    searchInput.value = '';
    clearSearchBtn.style.display = 'none';

    displayedStudentsEl.textContent = allStudents.length;
}

// Show Table View
function showTableView(className) {
    currentView = 'table';
    selectedClass = className;

    tilesSection.style.display = 'none';
    tableSection.style.display = 'block';
    searchSection.style.display = 'block';

    selectedClassNameEl.textContent = className;

    filteredStudents = allStudents.filter(s => s.rombel === className);

    renderTable();
    updateStats();
}

// Handle Search
function handleSearch(e) {
    if (currentView !== 'table') return;

    const searchTerm = e.target.value.toLowerCase().trim();
    clearSearchBtn.style.display = searchTerm ? 'flex' : 'none';

    applyFilters();
}

// Clear Search
function clearSearch() {
    searchInput.value = '';
    clearSearchBtn.style.display = 'none';
    applyFilters();
}

// Apply Filters
function applyFilters() {
    if (currentView !== 'table' || !selectedClass) return;

    const searchTerm = searchInput.value.toLowerCase().trim();
    const classStudents = allStudents.filter(s => s.rombel === selectedClass);

    filteredStudents = classStudents.filter(student => {
        const matchesSearch = !searchTerm ||
            student.nis.toLowerCase().includes(searchTerm) ||
            student.nama.toLowerCase().includes(searchTerm);

        return matchesSearch;
    });

    renderTable();
    updateStats();
}

// Render Table
function renderTable() {
    const table = document.getElementById('studentTable');

    if (filteredStudents.length === 0) {
        table.style.display = 'none';
        emptyState.style.display = 'block';
        errorState.style.display = 'none';
        return;
    }

    table.style.display = 'table';
    emptyState.style.display = 'none';
    errorState.style.display = 'none';

    tableBody.innerHTML = '';

    filteredStudents.forEach((student, index) => {
        const row = document.createElement('tr');
        row.setAttribute('data-gender', student.jenisKelamin);
        row.style.animationDelay = `${index * 0.05}s`;

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${escapeHtml(student.nis)}</td>
            <td>${escapeHtml(student.nama)}</td>
            <td>${escapeHtml(student.rombel)}</td>
            <td>${escapeHtml(student.jenisKelamin)}</td>
        `;

        tableBody.appendChild(row);
    });
}

// Update Statistics
function updateStats() {
    totalStudentsEl.textContent = allStudents.length;
    displayedStudentsEl.textContent = currentView === 'tiles' ? allStudents.length : filteredStudents.length;

    animateValue(totalStudentsEl, 0, allStudents.length, 500);
    animateValue(displayedStudentsEl, 0, currentView === 'tiles' ? allStudents.length : filteredStudents.length, 500);
}

// Animate Number Counter
function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Handle Refresh
async function handleRefresh() {
    refreshBtn.classList.add('loading');
    refreshBtn.disabled = true;

    await loadData();

    setTimeout(() => {
        refreshBtn.classList.remove('loading');
        refreshBtn.disabled = false;
    }, 1000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Check if Apps Script URL is set
if (APPS_SCRIPT_URL === 'YOUR_APPS_SCRIPT_URL') {
    console.warn('⚠️ PERHATIAN: Silakan ganti YOUR_APPS_SCRIPT_URL dengan URL deployment Apps Script Anda di file app.js');
    console.warn('📖 Lihat DEPLOYMENT_GUIDE.md untuk panduan lengkap');
}
