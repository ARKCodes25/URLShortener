import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  try {
    const client = await clientPromise;
    const db = client.db("BitLinks");
    const body = await request.json();
    const collection = db.collection("URL");

    const doc = await collection.findOne({ ShortURL: body.ShortURL });
    if (doc) {
      return Response.json({
        success: false,
        error: true,
        message: "Already exists.",
      });
    }
    const result = await collection.insertOne({
      URL: body.URL,
      ShortURL: body.ShortURL
    });

    return Response.json({ success: true, error: false, message: "Created successfully." });
  } catch (err) {
    console.error(err);
    return Response.json({ success: false, error: true, message: err.message });
  }
}
