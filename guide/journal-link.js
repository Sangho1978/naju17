// The journal has its own public reader and server-authorized writing screen.
export const JOURNAL_URL='https://hanstrip-south-island-journal.kepco-kdn-5534.chatgpt.site';
const validDay=value=>typeof value==='string'&&/^2026-12-(1[3-9]|2[0-9]|3[01])$/.test(value);
export const journalDayURL=date=>validDay(date)?`${JOURNAL_URL}/day/${date}`:JOURNAL_URL;
export const journalWriteURL=date=>validDay(date)?`${JOURNAL_URL}/write?date=${encodeURIComponent(date)}`:`${JOURNAL_URL}/write`;
