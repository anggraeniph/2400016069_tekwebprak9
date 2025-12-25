import Link from 'next/link';
import { posts } from '../../data/posts';


export default function BlogList() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Daftar Artikel</h1>

      <div className="grid gap-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="rounded border bg-white p-4 shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-bold">{post.title}</h2>

            <p className="text-sm text-gray-500 mb-1">
              {post.author} · {post.date}
            </p>

            <p className="truncate text-gray-600">
              {post.content}
            </p>

            <Link
              href={`/blog/${post.slug}`}
              className="mt-2 inline-block text-blue-500 hover:underline"
            >
              Baca Selengkapnya &rarr;
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}