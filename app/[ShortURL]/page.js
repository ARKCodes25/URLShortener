import { redirect } from "next/navigation";
import clientPromise from "@/lib/mongodb";

export default async function Page({ params }) {
  const ShortURL  = (await params).ShortURL; 

  const client = await clientPromise;
  const db = client.db("BitLinks");
  const collection = db.collection("URL");

  const doc = await collection.findOne({ ShortURL: ShortURL });

  await fetch("http://localhost:3000/api/tracker", { method: "POST" });

  if (doc) {
   
    redirect(doc.URL);
  } else {
   
    redirect(`${process.env.NEXT_PUBLIC_HOST}`);
  }
}
