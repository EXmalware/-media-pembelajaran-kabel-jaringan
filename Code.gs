// Google Apps Script untuk Data Siswa
// Deploy sebagai Web App dengan akses "Anyone"
// Digunakan sebagai API endpoint untuk GitHub Pages

const SHEET_ID = '1PuhlOEbzpzb5jb06oJZ27A0Dn5slxisP2JzSvSv1X40';
const SHEET_NAME = 'DATA SISWA';

// Fungsi untuk handle GET request
function doGet(e) {
  const action = e.parameter.action || 'getStudentData';
  
  if (action === 'getStudentData') {
    return handleGetStudentData();
  }
  
  return createResponse({ error: 'Invalid action' });
}

// Handle get student data
function handleGetStudentData() {
  try {
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      return createResponse({ 
        success: false, 
        message: 'Sheet "' + SHEET_NAME + '" tidak ditemukan' 
      });
    }
    
    const data = sheet.getDataRange().getValues();
    
    if (data.length === 0) {
      return createResponse({ 
        success: false, 
        message: 'Tidak ada data di sheet' 
      });
    }
    
    // Skip header row (row 0)
    const students = [];
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      
      // Skip empty rows
      if (!row[0] && !row[1]) continue;
      
      students.push({
        nis: row[0] ? String(row[0]).trim() : '',
        nama: row[1] ? String(row[1]).trim() : '',
        rombel: row[2] ? String(row[2]).trim() : '',
        jenisKelamin: row[3] ? String(row[3]).trim() : ''
      });
    }
    
    return createResponse({
      success: true,
      data: students,
      total: students.length
    });
    
  } catch (error) {
    return createResponse({
      success: false,
      message: error.toString()
    });
  }
}

// Create JSON response
function createResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
