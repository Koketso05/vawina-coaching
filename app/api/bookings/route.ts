import { calendar } from '@/lib/google-calendar';

export const runtime = 'nodejs'; // IMPORTANT

export async function POST(req: Request) {
  const body = await req.json();

  const event = {
    summary: 'Coaching Session',
    description: body.notes,
    start: {
      dateTime: body.start,
      timeZone: 'Africa/Johannesburg',
    },
    end: {
      dateTime: body.end,
      timeZone: 'Africa/Johannesburg',
    },
  };

  await calendar.events.insert({
    calendarId: '7081d3b05e6effece1becfe0708b3cb216df6684b9217e387a698a312f715ecf@group.calendar.google.com',   
    requestBody: event,
  });

  return Response.json({ success: true });
}