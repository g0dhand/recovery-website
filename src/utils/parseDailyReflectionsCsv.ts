import type { DailyReflection } from '../types/dailyReflections';

export async function parseDailyReflectionsCsv(): Promise<DailyReflection[]> {
  // Dynamically import the CSV as text
  const response = await fetch('/wp_DailyReflections.csv');
  const csvText = await response.text();
  const lines = csvText.split(/\r?\n/).filter(Boolean);
  const rows = lines.slice(1); // skip the header row
  console.log('[parseDailyReflectionsCsv] Loaded rows:', rows.length);
  // Use a robust CSV parser to handle quoted fields with commas/newlines
  function parseCsvLine(line: string): string[] {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i++; // skip next quote
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        result.push(current);
        current = '';
      } else {
        current += char;
      }
    }
    result.push(current);
    return result.map((col) => col.replace(/^"|"$/g, ''));
  }

  const parsed = rows.map((row) => {
    const cols = parseCsvLine(row);
    return {
      id: Number(cols[0]),
      month: Number(cols[1]),
      day: Number(cols[2]),
      title: cols[3],
      reading: cols[4],
      source: cols[5],
      thought: cols[6],
    };
  });
  console.log('[parseDailyReflectionsCsv] First parsed:', parsed[0]);
  return parsed;
}
