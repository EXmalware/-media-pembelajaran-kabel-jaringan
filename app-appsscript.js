// State Management
let allStudents = [];
let filteredStudents = [];

// DOM Elements
const loadingScreen = document.getElementById('loadingScreen');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearch');
const classFilter = document.getElementById('classFilter');
const refreshBtn = document.getElementById('refreshBtn');
const tableBody = document.getElementById('tableBody');
const emptyState = document.getElementById('emptyState');
const errorState = document.getElementById('errorState');
const errorMessage = document.getElementById('errorMessage');
const totalStudentsEl = document.getElementById('totalStudents');
const displayedStudentsEl = document.getElementById('displayedStudents');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    searchInput.addEventListener('input', handleSearch);
    clearSearchBtn.addEventListener('click', clearSearch);
    classFilter.addEventListener('change', handleFilter);
    refreshBtn.addEventListener('click', handleRefresh);
}

// Load Data from Google Apps Script
function loadData() {
    showLoading(true);
    hideError();

    // Call Google Apps Script function
    google.script.run
        .withSuccessHandler(onDataLoaded)
        .withFailureHandler(onDataError)
        .getStudentData();
}

// Handle successful data load
function onDataLoaded(result) {
    if (!result.success) {
        onDataError(result.message || 'Gagal memuat data');
        return;
    }

    allStudents = result.data.map((student, index) => ({
        id: index + 1,
        nis: student.nis,
        nama: student.nama,
        rombel: student.rombel,
        jenisKelamin: student.jenisKelamin
    }));

    // Populate class filter
    populateClassFilter();

    // Display all students initially
    filteredStudents = [...allStudents];
    renderTable();
    updateStats();

    // Hide loading screen with delay for smooth transition
    setTimeout(() => {
        showLoading(false);
    }, 500);
}

// Handle data load error
function onDataError(error) {
    console.error('Error loading data:', error);
    showError(error.toString());
    showLoading(false);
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
    document.getElementById('studentTable').style.display = 'none';
    emptyState.style.display = 'none';
}

// Hide Error State
function hideError() {
    errorState.style.display = 'none';
}

// Populate Class Filter Dropdown
function populateClassFilter() {
    const classes = [...new Set(allStudents.map(s => s.rombel))].filter(c => c).sort();

    classFilter.innerHTML = '<option value="">Semua Kelas</option>';

    classes.forEach(className => {
        const option = document.createElement('option');
        option.value = className;
        option.textContent = className;
        classFilter.appendChild(option);
    });
}

// Handle Search
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();

    // Show/hide clear button
    clearSearchBtn.style.display = searchTerm ? 'flex' : 'none';

    applyFilters();
}

// Clear Search
function clearSearch() {
    searchInput.value = '';
    clearSearchBtn.style.display = 'none';
    applyFilters();
}

// Handle Filter
function handleFilter() {
    applyFilters();
}

// Apply All Filters
function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedClass = classFilter.value;

    filteredStudents = allStudents.filter(student => {
        // Search filter (NIS, Nama, or Rombel)
        const matchesSearch = !searchTerm ||
            student.nis.toLowerCase().includes(searchTerm) ||
            student.nama.toLowerCase().includes(searchTerm) ||
            student.rombel.toLowerCase().includes(searchTerm);

        // Class filter
        const matchesClass = !selectedClass || student.rombel === selectedClass;

        return matchesSearch && matchesClass;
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

        // Add staggered animation delay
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
    displayedStudentsEl.textContent = filteredStudents.length;

    // Animate numbers
    animateValue(totalStudentsEl, 0, allStudents.length, 500);
    animateValue(displayedStudentsEl, 0, filteredStudents.length, 500);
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
