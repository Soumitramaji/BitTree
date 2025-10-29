import clientPromise from "@/lib/mongodb";

export async function POST(req) {
  try {
    const body = await req.json();
    const { handle } = body;

    if (!handle) {
      return Response.json({ exists: false }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("bittree");
    const collection = db.collection("links");

    const existing = await collection.findOne({ handle });

    return Response.json({ exists: !!existing }, { status: 200 });
  } catch (err) {
    console.error(err);
    return Response.json({ exists: false }, { status: 500 });
  }
}
