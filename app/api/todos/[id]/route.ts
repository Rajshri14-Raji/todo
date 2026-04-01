import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// UPDATE
export async function PUT(req: Request, { params }: any) {
  const { id } = params;
  const body = await req.json();

  const updated = await prisma.todo.update({
    where: { id: Number(id) },
    data: body,
  });

  return NextResponse.json(updated);
}

// DELETE
export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params; // ✅ FIX

  console.log("DELETE ID:", id);

  if (!id) {
    return NextResponse.json({ error: "ID missing" }, { status: 400 });
  }

  await prisma.todo.delete({
    where: { id: Number(id) },
  });

  return NextResponse.json({ message: "Deleted" });
}