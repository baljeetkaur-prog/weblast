"use client";
import Link from "next/link";
import { blogs } from "../../data/blogs";
import "./BlogDetailPage.css";
import { FaCalendarAlt, FaChevronRight, FaSearch, FaUser } from "react-icons/fa";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

type Props = {
  slug: string;
};

export default function BlogDetailPage({ slug }: Props) {
  const router = useRouter();
const [searchTerm, setSearchTerm] = useState("");
const [activeCategory, setActiveCategory] = useState("All");
 const blog = blogs.find((b) => b.slug === slug); 

  if (!blog) {
    return <div>Blog not found</div>;
  }

const categories = ["All", ...new Set(blogs.map((b) => b.category))];

  const allTags = [...new Set(blogs.flatMap((b) => b.tags))].slice(0, 15);

  const recentPosts = [...blogs]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);
function parseDesc(text: string) {
  const lines = text.split("\n");
  let html = "";
  let inList = false;

  for (let line of lines) {
    line = line.trim();

    // ✅ skip empty lines (IMPORTANT)
    if (!line) continue;

    if (line.startsWith("## ")) {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
      html += `<h2>${line.replace("## ", "")}</h2>`;
    } 
    else if (line.startsWith("### ")) {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
      html += `<h3>${line.replace("### ", "")}</h3>`;
    } 
    else if (line.startsWith("- ")) {
      if (!inList) {
        html += "<ul>";
        inList = true;
      }
      html += `<li>${line.replace("- ", "")}</li>`;
    } 
    else {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
      html += `<p>${line}</p>`;
    }
  }

  if (inList) html += "</ul>";

  return html;
}
useEffect(() => {
  AOS.init({
    duration: 800,
    once: true,
    easing: "ease-out-cubic",
  });
}, []);

  return (
    <div className="blogdetail-page">
        <div className="blogdetail-banner">
  <div className="blogdetail-overlay" />

  <div className="blogdetail-containerbanner">
   <h1 
  className="blogdetail-title"
  data-aos="fade-up"
>
  {blog.title}
</h1>

<div 
  className="blogdetail-breadcrumb"
  data-aos="fade-up"
  data-aos-delay="150"
>
      <Link href="/">Home</Link>
      <span> / </span>
      <Link href="/blogs">Blogs</Link>
      <span> / {blog.title}</span>
    </div>
  </div>
</div>
      <section className="blogdetail-section">
        <div className="blogdetail-container">

          {/* LEFT CONTENT */}
          <div className="blogdetail-left">
            {/* IMAGE */}
          <div 
  className="blogdetail-image"
  data-aos="zoom-in"
>
              <img src={blog.image} alt={blog.title} />
            </div>

            {/* META */}
       <div 
  className="blogdetail-meta"
  data-aos="fade-up"
  data-aos-delay="100"
>
  <span>
    <FaCalendarAlt className="meta-icon date-icon" />
    {blog.date}
  </span>

  <span>
    <FaUser className="meta-icon author-icon" />
    {blog.author}
  </span>
</div>

            <div className="blogdetail-divider" />
            <h2 
  className="blogdetail-main-title"
  data-aos="fade-up"
  data-aos-delay="150"
>{blog.title}</h2>

            {/* CONTENT - Improved regex handling */}
 <div
  className="blogdetail-content"
  data-aos="fade-up"
  data-aos-delay="200"
  dangerouslySetInnerHTML={{
    __html: parseDesc(blog.desc)
  }}
/>
           <div 
  className="blogdetail-bottom-tags"
  data-aos="fade-up"
  data-aos-delay="250"
>
  {blog.tags.map((tag: string, i: number) => (
    <span key={i} className="blogdetail-bottom-tag">
      {tag}
    </span>
  ))}
</div>
          </div>
          
          
          

          {/* RIGHT SIDEBAR */}
          <div className="blogdetail-sidebar">
            {/* SEARCH */}
            <div className="blogdetail-search">
              <div className="blogdetail-searchbox">
                <FaSearch />
              <input
  placeholder="Search..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>
              </div>
           <button
  onClick={() => {
    if (searchTerm.trim()) {
      router.push(`/blogs?search=${encodeURIComponent(searchTerm)}`);
    }
  }}
>
  Search
</button>
            </div>

            {/* RECENT POSTS */}
            <div className="blogdetail-recent">
              <h4>Recent Posts</h4>
              <ul>
                {recentPosts.map((post) => (
                  <li key={post.id}>
                    <FaChevronRight />
                    <Link href={post.link}>{post.title}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* CATEGORIES */}
            <div className="blogdetail-categories">
              <h4>Categories</h4>
           <ul>
  {categories.map((cat, i) => (
    <li key={i}>
      <FaChevronRight />
      <button className="detailcategories-btn"
        onClick={() => {
          router.push(`/blogs?category=${encodeURIComponent(cat)}`);
        }}
      >
        {cat}
      </button>
    </li>
  ))}
</ul>
            </div>

            {/* TAGS */}
            <div className="blogdetail-tags">
              <h4>Tags</h4>
              <div>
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