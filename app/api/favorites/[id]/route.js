import { getDB } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function DELETE(_, { params }) {
  const { id } = await params;
  const db = await getDB();
  await db.collection("favorites").deleteOne({ _id: new ObjectId(id) });
  return Response.json({ delete: "true" });
}
