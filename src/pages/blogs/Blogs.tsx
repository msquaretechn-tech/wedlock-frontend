import banner from "../../assets/blogs-banner.jpeg";
import { SEO_BY_PATH } from "../../seo/seoConfig";
import { blogPosts } from "./blogPosts";

const Blogs = () => {
  const h1 = SEO_BY_PATH["/blogs"].h1;

  return (
    <div className="flex flex-col pt-20 md:pt-24">
      <img
        src={banner}
        alt="The Wedlock Journal - advice, stories and honest guidance"
        className="h-auto w-full"
      />

      <div className="px-6 py-10 md:px-16 md:py-14">
        <h1 className="mx-auto max-w-4xl text-balance text-center text-2xl font-semibold md:text-4xl">
          {h1}
        </h1>

        {blogPosts.length > 0 ? (
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <article key={post.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                {post.image && (
                  <img src={post.image} alt={post.title} className="h-48 w-full object-cover" />
                )}
                <div className="space-y-2 p-5">
                  <p className="text-sm font-semibold text-[#007EAF]">{post.category}</p>
                  <h2 className="text-xl font-semibold">{post.title}</h2>
                  <p className="text-[#475467]">{post.excerpt}</p>
                  <p className="text-sm text-[#475467]">{post.date}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-10 text-center text-lg text-[#475467]">
            Our first articles are on the way. Please check back soon.
          </p>
        )}
      </div>
    </div>
  );
};

export default Blogs;
