import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Feature deprecated. Programs do not use registrations or tickets." }, { status: 410 });
}

export async function POST() {
  return NextResponse.json({ message: "Feature deprecated. Programs do not use registrations or tickets." }, { status: 410 });
}

export async function PATCH() {
  return NextResponse.json({ message: "Feature deprecated. Programs do not use registrations or tickets." }, { status: 410 });
}

export async function DELETE() {
  return NextResponse.json({ message: "Feature deprecated. Programs do not use registrations or tickets." }, { status: 410 });
}
