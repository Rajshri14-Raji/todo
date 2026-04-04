import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET all todos
export async function GET() {
  try {
    const todos = await prisma.todo.findMany();
    return NextResponse.json(todos);
  } catch (error) {
     console.error(error); 
    return NextResponse.json({ error: "Failed to fetch todos" }, { status: 500 });
  }
}

// CREATE todo
export async function POST(req: Request) {
  try {
    const { title } = await req.json();

    const todo = await prisma.todo.create({
      data: { title },
    });

    return NextResponse.json(todo);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create todo" }, { status: 500 });
  }
}
