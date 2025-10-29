import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  try {
    const body = await request.json();
    const { handle, links, pic, desc } = body;

    if (!handle || !Array.isArray(links)) {
      return Response.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("bittree");
    const collection = db.collection("links");

    const existing = await collection.findOne({ handle });
    if (existing) {
      return Response.json(
        { success: false, message: "This Bittree already exists!" },
        { status: 409 }
      );
    }

    const result = await collection.insertOne({
      handle,
      links,
      pic,
      desc,
      createdAt: new Date(),
    });

    return Response.json(
      { success: true, message: "Bittree created successfully", id: result.insertedId },
      { status: 201 }
    );
  } catch (err) {
    console.error("Error creating bittree:", err);
    return Response.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
