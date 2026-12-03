import Link from "next/link";
const categories: Record<string, string> = {
  bengali: "Bengali Cartoons",
  hindi: "Hindi Cartoons",
  english: "English Cartoons",
  "kids-stories": "Kids Stories",
  "moral-stories": "Moral Stories",
  funny: "Funny Cartoons",
  "2d-3d": "2D & 3D Cartoons",
};
export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = categories[slug] || "Cartoon Category";
  return (
    <main style={{ padding: "40px 20px", maxWidth: "1100px", margin: "auto" }}>
      <Link href="/" style={{ color: "#2563eb" }}>← Back to Home</Link>
      <h1 style={{ fontSize: "32px", fontWeight: "bold", marginTop: "25px" }}>{title}</h1>
      <p style={{ marginTop: "15px", color: "#666" }}>Welcome to Cartoon World!</p>
      <div style={{ marginTop: "30px", padding: "35px", background: "#f3f4f6", borderRadius: "12px", textAlign: "center" }}>
        <h2 style={{ fontSize: "22px", fontWeight: "bold" }}>Videos Coming Soon!</h2>
        <p style={{ marginTop: "10px" }}>New cartoons and stories will be added here.</p>
      </div>
    </main>
  );
}