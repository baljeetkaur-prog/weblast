"use client";

import Link from "next/link";
import "./BlogPage.css";
import { blogs } from "../data/blogs";
import { useState } from "react";
import { FaArrowRight, FaChevronRight, FaSearch } from "react-icons/fa";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AOS from "aos";
import "aos/dist/aos.css";

export default function BlogPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const router = useRouter();

const blogsPerPage = 8;
const [searchTerm, setSearchTerm]=useState(""); 

const [activeCategory, setActiveCategory] = useState("All");
const filteredBlogs = blogs.filter((blog) => {
  const term = searchTerm.toLowerCase();

  const matchesSearch =
    blog.title.toLowerCase().includes(term) ||
    blog.shortDesc.toLowerCase().includes(term) ||
    blog.category.toLowerCase().includes(term) ||
    blog.tags.some((tag) => tag.toLowerCase().includes(term));

  const matchesCategory =
    activeCategory === "All" || blog.category === activeCategory;

  return matchesSearch && matchesCategory;
});
const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

const startIndex = (currentPage - 1) * blogsPerPage;

const currentBlogs = filteredBlogs.slice(
  startIndex,
  startIndex + blogsPerPage
);

const categories = ["All", ...new Set(blogs.map((b) => b.category))];


const allTags = [
  ...new Set(blogs.flatMap((b) => b.tags))
].slice(0, 15);
const recentPosts = [...blogs]
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  .slice(0, 5);
const handleCategoryClick = (cat: string) => {
  router.push(`/blogs?category=${encodeURIComponent(cat)}`);
};
const searchParams = useSearchParams();

useEffect(() => {
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "All";

  setSearchTerm(search);
  setActiveCategory(category);
  setCurrentPage(1);
}, [searchParams]);
useEffect(() => {
  AOS.init({
    duration: 800,
    once: true,
    easing: "ease-out-cubic",
  });
}, []);

  return (
    <div className="blogpage">

      {/* ===== Banner ===== */}
      <div className="blogpage-banner">
        <div className="blogpage-overlay" />

        <div className="blogpage-container">
         <h1 
  className="blogpage-title"
  data-aos="fade-up"
>
  Blogs
</h1>

<div 
  className="blogpage-breadcrumb"
  data-aos="fade-up"
  data-aos-delay="150"
>
            <Link href="/">Home</Link>
            <span> / Blogs</span>
          </div>
        </div>
      </div>
      {/* ===== Blog Content Section ===== */}
<section className="blogmain-section">
  <div className="blogmain-container">

    {/* LEFT: BLOGS */}
    <div className="blogmain-left">
      <div className="blogmain-grid">

     {currentBlogs.length === 0 ? (
  <div className="no-results">
    No result found
  </div>
) : (
  currentBlogs.map((blog, index) => (
    <div 
  className="blogmain-card" 
  key={blog.id}
  data-aos="fade-up"
  data-aos-delay={index * 100}
>
      <div className="blogmain-image">
        <img src={blog.image} alt={blog.title} />
        <span className="blogmain-date">{blog.date}</span>
      </div>

      <div className="blogmain-content">
        <h3>{blog.title}</h3>
        <p>{blog.shortDesc}</p>

        <Link href={`/blogs/${blog.slug}`} className="blogmain-read">
          Read More <FaArrowRight />
        </Link>
      </div>
    </div>
  ))
)}

      </div>
      {totalPages > 1 && (
  <div className="blog-pagination">
    
    {/* Prev */}
    <button
      disabled={currentPage === 1}
      onClick={() => setCurrentPage((p) => p - 1)}
    >
      Prev
    </button>

    {/* Numbers */}
    {Array.from({ length: totalPages }, (_, i) => (
      <button
        key={i}
        className={currentPage === i + 1 ? "active" : ""}
        onClick={() => setCurrentPage(i + 1)}
      >
        {i + 1}
      </button>
    ))}

    {/* Next */}
    <button
      disabled={currentPage === totalPages}
      onClick={() => setCurrentPage((p) => p + 1)}
    >
      Next
    </button>

  </div>
)}
    </div>

    {/* RIGHT: SIDEBAR */}
    <div className="blogmain-sidebar">

<div className="blogsearch-wrap">
  <div className="blogsearch-inputbox">
    <span className="blogsearch-icon">
      <FaSearch />
    </span>
   <input
  type="text"
  placeholder="Search..."
  value={searchTerm}
  onChange={(e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // reset page on search
  }}
/>
  </div>

  <button onClick={() => setCurrentPage(1)}>
  Search
</button>
</div>

{/* RECENT POSTS */}
<div className="recentposts-wrap">
  <h4 className="recentposts-title">Recent Posts</h4>

 <ul className="recentposts-list">
  {recentPosts.map((post) => (
    <li key={post.id}>
      <FaChevronRight />
      <Link href={post.link}>{post.title}</Link>
    </li>
  ))}
</ul>
</div>

<div className="categories-wrap">
  <h4 className="categories-title">Categories</h4>

  <ul className="categories-list">
    {categories.map((cat, i) => (
      <li key={i}>
        <FaChevronRight />
    <button
  className={activeCategory === cat ? "active-category" : ""}
  onClick={() => handleCategoryClick(cat)}
>
  {cat}
</button>
      </li>
    ))}
  </ul>
</div>

      {/* TAGS */}
{/* TAGS */}
<div className="tags-wrap">
  <h4 className="tags-title">Tags</h4>

  <div className="tags-list">
    {allTags.map((tag, i) => (
      <span key={i}>{tag}</span>
    ))}
  </div>
</div>

    </div>

  </div>
</section>

    </div>
  );
}