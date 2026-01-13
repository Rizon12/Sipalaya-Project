import React from "react";

function BlogSection() {
  const blogs = [
    {
      title: "Top IT Industry Trends for 2026",
      category: "IT Industry",
      excerpt: "Explore the latest innovations in AI, cloud computing, and cybersecurity shaping the IT world.",
      keywords: ["AI", "Cloud", "Cybersecurity", "IT Trends"],
    },
    {
      title: "5 Essential Tips for Learning Programming",
      category: "Programming Tips",
      excerpt: "From practicing daily to building projects, discover strategies to master coding faster.",
      keywords: ["Programming", "Learning", "Coding Tips"],
    },
    {
      title: "Career Guidance in Tech Fields",
      category: "Career Advice",
      excerpt: "Understand career paths in software development, data science, and design, with practical guidance.",
      keywords: ["Career", "Tech Jobs", "Guidance"],
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">Blog Section</h1>

      {/* Content Ideas */}
      <section className="mb-16 max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-semibold mb-6">Content Ideas</h2>
        <ul className="list-disc list-inside text-gray-700 text-left">
          <li>IT industry trends</li>
          <li>Learning tips for programming</li>
          <li>Career guidance in tech fields</li>
        </ul>
      </section>

      {/* SEO Benefits */}
      <section className="mb-16 max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-semibold mb-6">SEO Benefits</h2>
        <p className="text-gray-700 mb-4">
          Publishing keyword-rich articles improves website traffic and search engine ranking.
        </p>
        <p className="text-gray-700">
          Engaging content attracts potential students and builds trust through valuable insights.
        </p>
      </section>

      {/* Blog Cards */}
      <section>
        <h2 className="text-2xl font-semibold text-center mb-8">Latest Articles</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <div key={idx} className="bg-white shadow-md rounded p-6">
              <h3 className="text-xl font-bold mb-2">{blog.title}</h3>
              <p className="text-sm text-gray-500 mb-2">{blog.category}</p>
              <p className="text-gray-700 mb-4">{blog.excerpt}</p>
              <p className="text-xs text-gray-500 mb-4">
                Keywords: {blog.keywords.join(", ")}
              </p>
              <button className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 transition">
                Read More
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default BlogSection;