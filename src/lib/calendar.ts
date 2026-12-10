export function getGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: "Ananthanunni & Gayathri — Engagement",
    dates: "20270217T053000Z/20270217T063000Z", // 11:00 AM – 12:00 PM IST
    ctz: "Asia/Kolkata",
    location: "Le Grand Convention Centre, Njeezhoor, Kottayam, Kerala, India",
    details:
      "Together with joy, we invite you to celebrate the engagement of Ananthanunni & Gayathri.",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
