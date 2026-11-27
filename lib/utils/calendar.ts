/**
 * Calendar link and iCalendar (.ics) generation utilities
 */

export interface CalendarEventData {
  title: string;
  description: string;
  location: string;
  startDate: Date | string;
  endDate?: Date | string;
  timeString?: string | null;
  organizerName?: string;
  organizerEmail?: string;
  ticketCode?: string;
  eventUrl?: string;
}

/**
 * Parse date and time string into Start & End JS Date objects
 */
export function parseEventDates(startDateInput: Date | string, timeString?: string | null): { start: Date; end: Date } {
  const baseDate = typeof startDateInput === "string" ? new Date(startDateInput) : new Date(startDateInput);
  
  let startHour = 9;
  let startMin = 0;
  let endHour = 12;
  let endMin = 0;

  if (timeString) {
    // Look for times like "09:00 - 12:00 WIB" or "13.30 - 15.30" or "09:00"
    const matches = timeString.match(/(\d{1,2})[:.](\d{2})/g);
    if (matches && matches.length >= 1) {
      const [h1, m1] = matches[0].replace(".", ":").split(":").map(Number);
      if (!isNaN(h1) && !isNaN(m1)) {
        startHour = h1;
        startMin = m1;
      }
      if (matches.length >= 2) {
        const [h2, m2] = matches[1].replace(".", ":").split(":").map(Number);
        if (!isNaN(h2) && !isNaN(m2)) {
          endHour = h2;
          endMin = m2;
        }
      } else {
        endHour = startHour + 2;
        endMin = startMin;
      }
    }
  }

  // Treat as UTC+7 (WIB)
  const start = new Date(baseDate);
  start.setHours(startHour, startMin, 0, 0);

  const end = new Date(baseDate);
  end.setHours(endHour, endMin, 0, 0);

  return { start, end };
}

/**
 * Format Date to UTC string for Google Calendar and iCal (e.g. 20260925T020000Z)
 */
export function formatUtcDateTime(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

/**
 * Generate Google Calendar Add-to-Calendar URL
 */
export function generateGoogleCalendarUrl(event: CalendarEventData): string {
  const { start, end } = parseEventDates(event.startDate, event.timeString);
  const startStr = formatUtcDateTime(start);
  const endStr = formatUtcDateTime(end);

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${startStr}/${endStr}`,
    details: `${event.description}\n\nKode Tiket: ${event.ticketCode || "-"}\nPortal: ${event.eventUrl || "https://stas-rg.telkomuniversity.ac.id/events"}`,
    location: event.location,
    add: "CoE STAS-RG",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generate Outlook Live Calendar URL
 */
export function generateOutlookCalendarUrl(event: CalendarEventData): string {
  const { start, end } = parseEventDates(event.startDate, event.timeString);

  const params = new URLSearchParams({
    path: "/calendar/action/compose",
    rru: "addevent",
    subject: event.title,
    startdt: start.toISOString(),
    enddt: end.toISOString(),
    body: `${event.description}\n\nKode Tiket: ${event.ticketCode || "-"}`,
    location: event.location,
  });

  return `https://outlook.live.com/calendar/0/action/compose?${params.toString()}`;
}

/**
 * Generate iCalendar (.ics) string format for Apple Calendar, Outlook, and mobile devices
 */
export function generateIcsContent(event: CalendarEventData): string {
  const { start, end } = parseEventDates(event.startDate, event.timeString);
  const startStr = formatUtcDateTime(start);
  const endStr = formatUtcDateTime(end);
  const nowStr = formatUtcDateTime(new Date());
  const uid = `stas-event-${event.ticketCode || Date.now()}@stas.telkomuniversity.ac.id`;

  // Clean description for ICS (escape newlines and special characters)
  const cleanSummary = event.title.replace(/[\n\r]/g, " ");
  const cleanDesc = (
    `${event.description}\\n\\n` +
    `Kode Tiket: ${event.ticketCode || "-"}\\n` +
    `Lokasi: ${event.location}\\n` +
    `Penyelenggara: Center of Excellence STAS-RG Telkom University`
  ).replace(/[\r]/g, "").replace(/\n/g, "\\n");

  const cleanLocation = event.location.replace(/[\n\r]/g, " ");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//CoE STAS-RG//Event Calendar 1.0//ID",
    "CALSCALE:GREGORIAN",
    "METHOD:REQUEST",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${nowStr}`,
    `DTSTART:${startStr}`,
    `DTEND:${endStr}`,
    `SUMMARY:${cleanSummary}`,
    `DESCRIPTION:${cleanDesc}`,
    `LOCATION:${cleanLocation}`,
    "ORGANIZER;CN=CoE STAS-RG Telkom University:mailto:no-reply@stas.telkomuniversity.ac.id",
    "STATUS:CONFIRMED",
    "SEQUENCE:0",
    "BEGIN:VALARM",
    "TRIGGER:-PT2H",
    "ACTION:DISPLAY",
    `DESCRIPTION:Pengingat Event: ${cleanSummary}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
