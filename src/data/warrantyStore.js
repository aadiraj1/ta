// Warranty Store with localStorage persistence.
// Pre-seeded with sample tokens so you can test the full QR -> Installer -> Check flow immediately.
// In production, replace these functions with API calls to your backend / database.

const STORAGE_KEY = 'takamasu_warranty_records_v1';

const DEFAULT_RECORDS = {
  'TAKA-8F4K-92PX-7M1Q': {
    code: 'TAKA-8F4K-92PX-7M1Q',
    productName: 'Takamasu Ultimate Gloss PPF',
    batchNumber: 'BATCH-2026-09A',
    status: 'unregistered', // 'unregistered' | 'registered'
    createdAt: '2026-09-01T00:00:00.000Z',
    registration: null,
  },
  'TAKA-3N7V-41QR-9K2W': {
    code: 'TAKA-3N7V-41QR-9K2W',
    productName: 'Takamasu Stealth Matte PPF',
    batchNumber: 'BATCH-2026-09B',
    status: 'unregistered',
    createdAt: '2026-09-05T00:00:00.000Z',
    registration: null,
  },
  'TAKA-5P2M-88LX-4J6Z': {
    code: 'TAKA-5P2M-88LX-4J6Z',
    productName: 'Takamasu Ceramic Shield PPF',
    batchNumber: 'BATCH-2026-10A',
    status: 'registered',
    createdAt: '2026-10-01T00:00:00.000Z',
    registration: {
      customerName: 'Alex Rivera',
      customerEmail: 'alex.rivera@example.com',
      customerPhone: '+1 555-0192',
      vehicleInfo: '2025 Porsche 911 Carrera',
      installerName: 'Takamasu Certified Studio - West',
      installerId: 'INST-104',
      installationDate: '2026-10-15',
      warrantyYears: 10,
      registeredAt: '2026-10-15T14:30:00.000Z',
    },
  },
};

function loadRecords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_RECORDS));
      return { ...DEFAULT_RECORDS };
    }
    return JSON.parse(raw);
  } catch {
    return { ...DEFAULT_RECORDS };
  }
}

function saveRecords(records) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // ignore storage quota errors
  }
}

export function normalizeCode(code) {
  return String(code || '').trim().toUpperCase();
}

/**
 * Validates a QR token / warranty code.
 * Also accepts any custom code matching TAKA-XXXX-XXXX-XXXX or WRN-XXXX-XXXX-XXXX
 * so QR codes you generate yourself work seamlessly in testing.
 */
export function getWarrantyByCode(rawCode) {
  const code = normalizeCode(rawCode);
  if (!code) return null;

  const records = loadRecords();
  if (records[code]) {
    return records[code];
  }

  // Allow newly generated QR tokens matching:
  // T75-XXXX-XXXX-XXXX (7.5 mil PPF)
  // T85-XXXX-XXXX-XXXX (8.5 mil PPF)
  // TAKA-XXXX-XXXX-XXXX or WRN-XXXX-XXXX-XXXX (General PPF)
  if (/^(T75|T85|TAKA|WRN)-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)) {
    const is75 = code.startsWith('T75-');
    const is85 = code.startsWith('T85-');
    const productName = is75
      ? 'Takamasu 7.5 mil Paint Protection Film'
      : is85
      ? 'Takamasu 8.5 mil Paint Protection Film'
      : 'Takamasu Paint Protection Film';

    const newRecord = {
      code,
      productName,
      thickness: is75 ? '7.5 mil' : is85 ? '8.5 mil' : 'Standard',
      defaultWarrantyYears: is75 ? 7 : 10,
      batchNumber: is75 ? 'BATCH-75MIL-2026' : is85 ? 'BATCH-85MIL-2026' : 'BATCH-2026-QR',
      status: 'unregistered',
      createdAt: new Date().toISOString(),
      registration: null,
    };
    records[code] = newRecord;
    saveRecords(records);
    return newRecord;
  }

  return null;
}

export function registerWarranty(rawCode, details) {
  const code = normalizeCode(rawCode);
  const records = loadRecords();
  const existing = records[code] || getWarrantyByCode(code);

  if (!existing) {
    throw new Error('Invalid warranty code. Please check the code and try again.');
  }

  if (existing.status === 'registered') {
    throw new Error(
      `This warranty code (${code}) was already registered on ${new Date(
        existing.registration.registeredAt
      ).toLocaleDateString()}.`
    );
  }

  const updated = {
    ...existing,
    status: 'registered',
    registration: {
      ...details,
      registeredAt: new Date().toISOString(),
    },
  };

  records[code] = updated;
  saveRecords(records);
  return updated;
}

export function calculateRemainingWarranty(installationDateStr, warrantyYears) {
  const start = new Date(installationDateStr);
  if (Number.isNaN(start.getTime())) {
    return null;
  }

  const end = new Date(start);
  end.setFullYear(end.getFullYear() + Number(warrantyYears || 10));

  const now = new Date();
  const diffMs = end.getTime() - now.getTime();
  const isExpired = diffMs <= 0;

  if (isExpired) {
    return {
      isExpired: true,
      expirationDate: end.toISOString().split('T')[0],
      years: 0,
      months: 0,
      days: 0,
      totalDaysRemaining: 0,
    };
  }

  const totalDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  const years = Math.floor(totalDays / 365);
  const remainingAfterYears = totalDays % 365;
  const months = Math.floor(remainingAfterYears / 30);
  const days = remainingAfterYears % 30;

  return {
    isExpired: false,
    expirationDate: end.toISOString().split('T')[0],
    years,
    months,
    days,
    totalDaysRemaining: totalDays,
  };
}
