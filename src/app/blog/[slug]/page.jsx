import { posts } from "../../../data/posts";

export default async function BlogDetail({ params }) {
  const { slug } = await params;

  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="mt-10 text-center text-red-500">
        Artikel tidak ditemukan!
      </div>
    );
  }

  return (
    <article className="mx-auto mt-8 max-w-2xl">
      <h1 className="mb-2 text-4xl font-bold">{post.title}</h1>

      <p className="mb-6 text-gray-500">
        {post.author} · {post.date}
      </p>

      <div className="prose">
        <p>{post.content}</p>
      </div>

      <br />

      <a href="/blog" className="text-blue-600 hover:underline">
        ← Kembali ke Daftar
      </a>
    </article>
  );
}
