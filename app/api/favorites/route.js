import { getDB } from "@/lib/mongodb";

export async function GET() {
  const db = await getDB();
  const favorites = await db
    .collection("favorites")
    .find({})
    .sort({ _id: -1 })
    .toArray();
  return Response.json(favorites);
}

export async function POST(req) {
  const movie = await req.json();

  const db = await getDB();
  await db.collection("favorites").insertOne(movie);
  return Response.json({ message: "Movie added!" });
}
