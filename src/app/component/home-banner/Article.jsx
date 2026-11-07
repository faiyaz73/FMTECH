
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const blogs = [
  {
    category: "Web Development",
    date: "November 05, 2026",
    title: "How to Build a Modern Website That Converts Visitors",
    description:
      "Discover the essential elements of a modern website that creates a great user experience and turns visitors into customers.",
    image: "/why-choose-us.jpg",
    link: "/blog/modern-website-design",
  },
  {
    category: "Digital Marketing",
    date: "November 02, 2026",
    title: "Digital Marketing Strategies to Grow Your Business",
    description:
      "Explore effective digital marketing strategies to improve your online visibility, attract potential customers and grow your brand.",
    image: "/why-choose-us.jpg",
    link: "/blog/digital-marketing-strategies",
  },
  {
    category: "SEO Optimization",
    date: "October 28, 2026",
    title: "SEO Tips to Improve Your Website's Google Rankings",
    description:
      "Learn practical SEO techniques to improve website performance, increase organic traffic and reach the right audience.",
    image: "/why-choose-us.jpg",
    link: "/blog/seo-tips",
  },
];

export default function BlogSection() {
  return (
    <section className="bg-white px-5 py-10 text-[#101828] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
           <div className="mb-10 text-center">

  {/* Blog Button */}
  <div className="mb-5 flex justify-center">
    <span className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-5 py-2 text-sm font-semibold tracking-wide text-orange-600 shadow-sm">
      Our Blog
    </span>
  </div>

  {/* Main Heading */}
  <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight text-[#101828] sm:text-4xl lg:text-5xl">
    Insights That Inspire
    <span className="text-orange-500"> Growth</span>
  </h2>

  {/* Description */}
  <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
    Explore the latest ideas, expert insights and practical tips
    on website development, SEO and digital marketing.
  </p>

</div>

        {/* Blog Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog, index) => (
            <motion.article
              key={blog.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_8px_35px_rgba(15,23,42,0.07)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(15,23,42,0.13)]"
            >
              {/* Image */}
              <Link href={blog.link} className="relative block h-60 overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-orange-500 shadow-md">
                  {blog.category}
                </span>
              </Link>

              {/* Content */}
              <div className="p-6 sm:p-7">
                <p className="text-xs font-medium text-gray-400">
                  {blog.date}
                </p>

                <h3 className="mt-4 text-xl font-bold leading-snug transition-colors duration-300 group-hover:text-orange-500">
                  {blog.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {blog.description}
                </p>

                {/* Read Article */}
                <Link
                  href={blog.link}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#101828] transition-all duration-300 hover:gap-4 hover:text-orange-500"
                >
                  Read Article
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Explore All Articles */}
        <div className="mt-14 flex justify-center">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-3 rounded-full border border-gray-200 px-7 py-4 text-sm font-bold text-[#101828] shadow-sm transition-all duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-white hover:shadow-lg hover:shadow-orange-500/20"
          >
            Explore All Articles
            <ArrowRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

      </div>
    </section>
  );
}
