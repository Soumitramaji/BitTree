import Link from "next/link";
import clientPromise from "@/lib/mongodb";
import { notFound } from "next/navigation";

export default async function Page({ params }) {
  const { handle } = await params;

  const client = await clientPromise;
  const db = client.db("bittree");
  const collection = db.collection("links");

  const item = await collection.findOne({ handle });

  if (!item) {
    return notFound();
  }

  return (
    <div className="flex min-h-screen bg-purple-800 justify-center items-start py-10 relative">
      {/* Home Button */}
      <Link
        href="/"
        className="absolute top-4 left-4 bg-white text-black px-4 py-2 rounded-full hover:bg-gray-200 transition"
      >
        🏠 Home
      </Link>
    <div className="flex min-h-screen bg-purple-800 justify-center items-start py-10">
      <div className="photo flex justify-center flex-col items-center gap-4">
        {item.pic && (
          <img
            className="rounded-full"
            height={100}
            width={100}
            src={item.pic}
            alt={item.handle}
          />
        )}
        <span className="font-bold text-xl">@{item.handle}</span>
        {item.desc && (
          <span className="dec max-w-72 text-center">{item.desc}</span>
        )}
        <div className="links">
          {item.links?.map((link, index) => (
            <Link key={index} target="_blank" href={link.link}>
              <div className="py-4 shadow-lg px-2 bg-purple-200 min-w-80 flex justify-center text-black rounded-md my-3">
                {link.linktext}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}
