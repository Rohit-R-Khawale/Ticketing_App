import Ticket from "@/app/(models)/Tickets";

import { NextResponse } from "next/server";

// This is the backend function to create the Ticked model in the database using frontend forms to gather data and put that data in the TicketData and make a new ticket model from it.
export async function POST(req) {
  try {
    const body = await req.json();
    const ticketData = body.formData;
    // console.log(ticketData);
    await Ticket.create(ticketData);
    return NextResponse.json({ message: "Ticket Created" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Error", error }, { status: 500 });
  }
}

// this is the endpoint to handle the get request from the frontend and send the data from the databse to frontend
export async function GET(req, res) {
  try {
    const tickets = await Ticket.find();
    return NextResponse.json({ tickets }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Error", error }, { status: 500 });
  }
}

// current time of the video: 1:55:35
