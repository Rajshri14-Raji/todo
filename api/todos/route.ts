import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET TODOS
export async function GET() {
  try {
    const todos = await prisma.todo.findMany();

    return NextResponse.json(todos); 
  } catch (error) {
    console.error("GET ERROR:", error);

    return NextResponse.json(
      { error: "Failed to fetch todos" },
      { status: 500 }
    );
  }
}

// CREATE TODO
export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.title) {
      return NextResponse.json(
        { error: "Title is required" },
        { status: 400 }
      );
    }

    const todo = await prisma.todo.create({
      data: { title: body.title },
    });

    return NextResponse.json(todo);
  } catch (error) {
    console.error("POST ERROR:", error);

    return NextResponse.json(
      { error: "Failed to create todo" },
      { status: 500 }
    );
  }
}