// frontend/components/PostCard.js
export default function PostCard({ post }) {
  return (
    <article className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="font-playfair text-xl">{post.title}</h3>
      <p className="text-sm text-muted-taupe mt-2">{post.excerpt}</p>
      <div className="mt-4">
        <a className="text-deep-plum font-medium" href={`/blog/${post.id}`}>Read more →</a>
      </div>
    </article>
  );
}
