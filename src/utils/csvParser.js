function parseCsvLine(line) {
  const values = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    const next = line[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === ',' && !inQuotes) {
      values.push(current.trim());
      current = '';
      continue;
    }

    current += char;
  }

  values.push(current.trim());
  return values;
}

export function parseCsv(text) {
  const lines = text
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .filter((line) => line.trim().length > 0);

  if (lines.length === 0) {
    throw new Error('CSV file is empty');
  }

  const headers = parseCsvLine(lines[0]);
  const rows = lines.slice(1).map(parseCsvLine);

  const columnCounts = headers.reduce((acc, header, index) => {
    const nonEmpty = rows.filter((row) => (row[index] ?? '').trim().length > 0).length;
    acc[header] = nonEmpty;
    return acc;
  }, {});

  return { headers, rows, columnCounts };
}

export const CONTACT_FIELDS = [
  { id: 'fullName', label: 'Full name', icon: 'user' },
  { id: 'firstName', label: 'First name', icon: 'user' },
  { id: 'lastName', label: 'Last name', icon: 'user' },
  { id: 'companyName', label: 'Company Name', icon: 'building' },
  { id: 'position', label: 'Position', icon: 'briefcase' },
  { id: 'headline', label: 'Headline', icon: 'calendar' },
];

function normalizeLabel(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function buildFieldMappings(headers, columnCounts) {
  const usedHeaders = new Set();

  const mappings = CONTACT_FIELDS.map((field) => {
    const match = headers.find((header) => {
      if (usedHeaders.has(header)) return false;
      return normalizeLabel(header) === normalizeLabel(field.label);
    });

    if (match) {
      usedHeaders.add(match);
      return {
        fieldId: field.id,
        fieldLabel: field.label,
        csvColumn: match,
        count: columnCounts[match] ?? 0,
        icon: field.icon,
      };
    }

    return {
      fieldId: field.id,
      fieldLabel: field.label,
      csvColumn: null,
      count: 0,
      icon: field.icon,
    };
  });

  const unmappedColumns = headers
    .filter((header) => !usedHeaders.has(header))
    .map((header) => ({
      name: header,
      count: columnCounts[header] ?? 0,
    }));

  return { mappings, unmappedColumns };
}
