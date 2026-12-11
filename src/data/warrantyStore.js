// Warranty Store with Supabase (multi-device) + localStorage fallback.
// When VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set, all reads/writes
// sync with your Supabase `warranties` table across all phones and PCs.

const STORAGE_KEY = 'takamasu_warranty_records_v1';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

export function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

function supabaseHeaders(extra = {}) {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

const DEFAULT_RECORDS = {
  'TAKA-8F4K-92PX-7M1Q': {
    code: 'TAKA-8F4K-92PX-7M1Q',
    productName: 'Takamasu 8.5 mil Paint Protection Film',
    thickness: '8.5 mil',
    defaultWarrantyYears: 8,
    batchNumber: 'BATCH-2026-09A',
    status: 'unregistered',
    createdAt: '2026-09-01T00:00:00.000Z',
    registration: null,
  },
  'TAKA-3N7V-41QR-9K2W': {
    code: 'TAKA-3N7V-41QR-9K2W',
    productName: 'Takamasu Stealth Matte PPF',
    thickness: '8.5 mil',
    defaultWarrantyYears: 8,
    batchNumber: 'BATCH-2026-09B',
    status: 'unregistered',
    createdAt: '2026-09-05T00:00:00.000Z',
    registration: null,
  },
  'TAKA-5P2M-88LX-4J6Z': {
    code: 'TAKA-5P2M-88LX-4J6Z',
    productName: 'Takamasu Ceramic Shield PPF',
    thickness: '8.5 mil',
    defaultWarrantyYears: 8,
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
      warrantyYears: 8,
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

function buildTokenTemplate(code) {
  if (!/^(T75|T85|TAKA|WRN)-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)) {
    return null;
  }
  const is75 = code.startsWith('T75-');
  const is85 = code.startsWith('T85-');
  const productName = is75
    ? 'Takamasu 7.5 mil Paint Protection Film'
    : is85
    ? 'Takamasu 8.5 mil Paint Protection Film'
    : 'Takamasu Paint Protection Film';

  return {
    code,
    productName,
    thickness: is75 ? '7.5 mil' : is85 ? '8.5 mil' : 'Standard',
    defaultWarrantyYears: is75 ? 6 : 8,
    batchNumber: is75 ? 'BATCH-75MIL-2026' : is85 ? 'BATCH-85MIL-2026' : 'BATCH-2026-QR',
    status: 'unregistered',
    createdAt: new Date().toISOString(),
    registration: null,
  };
}

function mapSupabaseRow(row) {
  return {
    code: row.code,
    productName: row.product_name,
    defaultWarrantyYears: row.default_warranty_years || 8,
    batchNumber: row.batch_number || 'BATCH-2026-QR',
    status: row.status || 'unregistered',
    createdAt: row.created_at,
    registration:
      row.status === 'registered'
        ? {
            customerName: row.customer_name,
            customerEmail: row.customer_email,
            customerPhone: row.customer_phone,
            vehicleInfo: row.vehicle_info,
            installationDate: row.installation_date,
            warrantyYears: row.warranty_years || row.default_warranty_years || 8,
            installerName: row.installer_name,
            installerId: row.installer_id,
            registeredAt: row.registered_at,
          }
        : null,
  };
}

export function getWarrantyByCode(rawCode) {
  const code = normalizeCode(rawCode);
  if (!code) return null;

  const records = loadRecords();
  if (records[code]) {
    return records[code];
  }

  const template = buildTokenTemplate(code);
  if (template) {
    records[code] = template;
    saveRecords(records);
    return template;
  }

  return null;
}

export async function getWarrantyByCodeAsync(rawCode) {
  const code = normalizeCode(rawCode);
  if (!code) return null;

  if (!isSupabaseConfigured()) {
    return getWarrantyByCode(code);
  }

  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/warranties?code=eq.${encodeURIComponent(code)}&select=*`,
      { headers: supabaseHeaders() }
    );
    if (res.ok) {
      const rows = await res.json();
      if (rows.length > 0) {
        return mapSupabaseRow(rows[0]);
      }
    }
  } catch {
    // fallback to local if network error
  }

  const template = buildTokenTemplate(code);
  if (template) {
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/warranties`, {
        method: 'POST',
        headers: supabaseHeaders({ Prefer: 'resolution=ignore-duplicates' }),
        body: JSON.stringify({
          code: template.code,
          product_name: template.productName,
          batch_number: template.batchNumber,
          status: 'unregistered',
          default_warranty_years: template.defaultWarrantyYears,
        }),
      });
    } catch {
      // ignore insert error
    }
    return template;
  }

  return getWarrantyByCode(code);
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

export async function registerWarrantyAsync(rawCode, details) {
  const code = normalizeCode(rawCode);
  if (!isSupabaseConfigured()) {
    return registerWarranty(code, details);
  }

  const existing = await getWarrantyByCodeAsync(code);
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

  const registeredAt = new Date().toISOString();
  const payload = {
    code,
    product_name: existing.productName,
    batch_number: existing.batchNumber,
    status: 'registered',
    default_warranty_years: existing.defaultWarrantyYears || 8,
    customer_name: details.customerName,
    customer_email: details.customerEmail,
    customer_phone: details.customerPhone || '',
    vehicle_info: details.vehicleInfo,
    installation_date: details.installationDate,
    warranty_years: Number(details.warrantyYears),
    installer_name: details.installerName,
    installer_id: details.installerId,
    registered_at: registeredAt,
  };

  const res = await fetch(`${SUPABASE_URL}/rest/v1/warranties`, {
    method: 'POST',
    headers: supabaseHeaders({ Prefer: 'resolution=merge-duplicates,return=representation' }),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Database error: ${errText}`);
  }

  const rows = await res.json();
  return rows.length > 0
    ? mapSupabaseRow(rows[0])
    : {
        ...existing,
        status: 'registered',
        registration: { ...details, registeredAt },
      };
}

export function calculateRemainingWarranty(installationDateStr, warrantyYears) {
  const start = new Date(installationDateStr);
  if (Number.isNaN(start.getTime())) {
    return null;
  }

  const end = new Date(start);
  end.setFullYear(end.getFullYear() + Number(warrantyYears || 8));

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
