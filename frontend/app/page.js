import Head from "next/head";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import PostCard from "../components/PostCard";

export default function Home() {
  // placeholder sample data
  const products = [
    { id: 1, title: "Silk Luxe Hijab", price: "29.00", img: "/images/hijab1.jpg" },
    { id: 2, title: "Layered Modest Dress", price: "64.00", img: "/images/product2.jpg" },
  ];
  const posts = [
    { id: 1, title: "Styling the Silk Hijab", excerpt: "Tips for draping silk hijabs elegantly." },
    { id: 2, title: "Modest Layering for Autumn", excerpt: "Layering basics for a feminine silhouette." },
  ];

  return (
    <>
      <Head>
        <meta name="description" content="Covered & Concealed — modest fashion, mindful style & curated finds." />
      </Head>
      <div className="min-h-screen bg-warm-beige">
        <Navbar />
        <main className="container mx-auto px-6 py-12">
          <section className="text-center py-12">
            <h1 className="text-4xl md:text-6xl font-playfair text-deep-plum mb-4">
              Covered & Concealed
            </h1>
            <p className="max-w-2xl mx-auto text-muted-taupe mb-6">
              Modern modest fashion — clean lines, feminine details, and thoughtful design for the hijabi wardrobe.
            </p>
            <div className="mt-6 flex items-center justify-center gap-4">
              <a className="px-6 py-3 rounded-2xl border-2 border-deep-plum font-semibold" href="#shop">Shop</a>
              <a className="px-6 py-3 rounded-2xl bg-deep-plum text-white font-semibold" href="#blog">Read the Blog</a>
            </div>
          </section>

          <section id="shop" className="py-10">
            <h2 className="text-2xl font-semibold mb-4">Shop featured</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>

          <section id="blog" className="py-10">
            <h2 className="text-2xl font-semibold mb-4">From the blog</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {posts.map(post => <PostCard key={post.id} post={post} />)}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
