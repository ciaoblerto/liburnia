import { addHours } from "date-fns";
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { reservationSchema } from "@/lib/validation";

const MAX_SEATS_PER_SLOT = 40;

export async function GET() {
  const reservations = await prisma.reservation.findMany({
    orderBy: { reservationAt: "asc" },
    take: 30,
  });

  return NextResponse.json({ reservations });
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = reservationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid reservation data.", details: parsed.error.issues },
      { status: 400 },
    );
  }

  const reservationAt = new Date(parsed.data.reservationAt);

  if (Number.isNaN(reservationAt.getTime())) {
    return NextResponse.json(
      { error: "Reservation date is invalid." },
      { status: 400 },
    );
  }

  const now = new Date();
  if (reservationAt < now) {
    return NextResponse.json(
      { error: "Please choose a future date and time." },
      { status: 400 },
    );
  }

  const slotStart = reservationAt;
  const slotEnd = addHours(reservationAt, 2);

  const concurrentReservations = await prisma.reservation.findMany({
    where: {
      reservationAt: {
        gte: slotStart,
        lt: slotEnd,
      },
    },
    select: { guests: true },
  });

  const bookedSeats = concurrentReservations.reduce(
    (sum, reservation) => sum + reservation.guests,
    0,
  );

  if (bookedSeats + parsed.data.guests > MAX_SEATS_PER_SLOT) {
    return NextResponse.json(
      {
        error:
          "This time slot is nearly full. Please choose another time or reduce party size.",
      },
      { status: 409 },
    );
  }

  const created = await prisma.reservation.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      guests: parsed.data.guests,
      reservationAt,
      notes: parsed.data.notes || null,
    },
  });

  return NextResponse.json(
    {
      message: "Reservation confirmed.",
      reservation: created,
    },
    { status: 201 },
  );
}
