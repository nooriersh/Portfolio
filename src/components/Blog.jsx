
import { useState, useEffect } from 'react';

import {
  BookOpen,
  CalendarDays,
  Clock3,
  Search,
  ArrowLeft,
  ArrowUpRight,
  X
} from 'lucide-react';

import { blogPosts } from '../data/blogPosts';
import '../styles/blog-page.css';

function Blog() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPost, setSelectedPost] = useState(null);

  const categories = [
    'All',
    ...new Set(blogPosts.map((post) => post.category))
  ];

  const filteredPosts = blogPosts
    .filter((post) => {
      const keyword = search.trim().toLowerCase();

      const matchesSearch =
        post.title.toLowerCase().includes(keyword) ||
        post.excerpt.toLowerCase().includes(keyword) ||
        post.category.toLowerCase().includes(keyword);

      const matchesCategory =
        selectedCategory === 'All' ||
        post.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  function formatDate(date) {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
      'en-US',
      {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }
    );
  }

  function openArticle(post) {
    setSelectedPost(post);
  }

  function closeArticle() {
    setSelectedPost(null);
  }

  useEffect(() => {
    if (selectedPost) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedPost]);

  /* FULL ARTICLE VIEW */

  if (selectedPost) {
    return (
      <main className="blog-page">

        <section className="blog-reading-hero">
          <div className="blog-topline">
            <span>JOURNAL</span>
            <span>THOUGHTS INTO WORDS</span>
          </div>

          <div className="blog-reading-hero-content">
            <p className="blog-eyebrow">
              READING / {selectedPost.category.toUpperCase()}
            </p>

            <h1>
              {selectedPost.title}
              <span>.</span>
            </h1>

            <p className="blog-hero-description">
              {selectedPost.excerpt}
            </p>
          </div>

          <div className="blog-hero-bottom">
            <span>IDEAS / LEARNING / EXPLORATION</span>
            <span>{selectedPost.readTime.toUpperCase()}</span>
          </div>
        </section>

        <section className="blog-reading-section">

          <div className="blog-reading-top">
            <button
              type="button"
              className="blog-back-button"
              onClick={closeArticle}
            >
              <ArrowLeft size={18} />
              Back to journal
            </button>

            <div className="blog-reading-meta">
              <span>
                <CalendarDays size={15} />
                {formatDate(selectedPost.date)}
              </span>

              <span>
                <Clock3 size={15} />
                {selectedPost.readTime}
              </span>
            </div>
          </div>

          <article className="blog-article">

            <div className="blog-article-label">
              <span>ARTICLE</span>
              <span>{selectedPost.category}</span>
            </div>

            <div className="blog-article-intro">
              <BookOpen size={25} strokeWidth={1.4} />

              <p>{selectedPost.excerpt}</p>
            </div>

            <div className="blog-article-content">
              {selectedPost.content.map((section, index) => (
                <section
                  className="blog-content-section"
                  key={`${selectedPost.id}-${index}`}
                >
                  <div className="blog-content-number">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div>
                    <h2>{section.heading}</h2>
                    <p>{section.text}</p>
                  </div>
                </section>
              ))}
            </div>

            <button
              type="button"
              className="blog-back-button blog-bottom-back"
              onClick={closeArticle}
            >
              <ArrowLeft size={18} />
              Return to all articles
            </button>

          </article>
        </section>

        <section className="blog-closing">
          <span>END OF ARTICLE</span>
          <h2>
            Stay curious.
            <span> Keep learning.</span>
          </h2>
        </section>

      </main>
    );
  }

  /* BLOG LISTING VIEW */

  return (
    <main className="blog-page">

      {/* INTRODUCTION */}

      <section className="blog-hero">

        <div className="blog-topline">
          <span>JOURNAL</span>
          <span>THOUGHTS INTO WORDS</span>
        </div>

        <div className="blog-hero-content">

          <p className="blog-eyebrow">
            NOTES FROM THE LEARNING PROCESS
          </p>

          <h1>
            The learning
            <span> journal.</span>
          </h1>

          <p className="blog-hero-description">
            Exploring software development, programming
            concepts and the technologies behind modern
            applications. A collection of ideas and things
            I've learned along the way.
          </p>

        </div>

        <div className="blog-hero-bottom">
          <span>READ / EXPLORE / UNDERSTAND</span>
          <span>
            {String(blogPosts.length).padStart(2, '0')} ARTICLES
          </span>
        </div>

      </section>

      {/* ARTICLE EXPLORER */}

      <section className="blog-explorer">

        <div className="blog-section-heading">
          <div>
            <span>THE COLLECTION</span>

            <h2>
              Ideas worth
              <span> exploring.</span>
            </h2>
          </div>

          <p>
            BROWSE THE JOURNAL
            <ArrowUpRight size={17} />
          </p>
        </div>

        {/* SEARCH AND FILTERS */}

        <div className="blog-controls">

          <div className="blog-search-box">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search articles"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="blog-search-clear"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <span className="blog-results-count">
            {String(filteredPosts.length).padStart(2, '0')} RESULTS
          </span>

        </div>

        <div className="blog-filters">
          {categories.map((category, index) => (
            <button
              key={category}
              type="button"
              className={`blog-filter-btn ${
                selectedCategory === category ? 'active' : ''
              }`}
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
            >
              <span>
                {String(index + 1).padStart(2, '0')}
              </span>

              {category}
            </button>
          ))}
        </div>

        {/* ARTICLE CARDS */}

        <div className="blog-grid">

          {filteredPosts.map((post, index) => (
            <article
              className="blog-card"
              key={post.id}
              style={{ '--card-index': index }}
            >

              <div className="blog-card-top">
                <span>
                  / {String(index + 1).padStart(2, '0')}
                </span>

                <BookOpen size={21} strokeWidth={1.4} />
              </div>

              <div className="blog-card-category">
                {post.category}
              </div>

              <div className="blog-card-content">
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </div>

              <div className="blog-card-meta">
                <span>
                  <CalendarDays size={14} />
                  {formatDate(post.date)}
                </span>

                <span>
                  <Clock3 size={14} />
                  {post.readTime}
                </span>
              </div>

              <button
                type="button"
                className="blog-read-button"
                onClick={() => openArticle(post)}
              >
                Read article
                <ArrowUpRight size={17} />
              </button>

            </article>
          ))}

        </div>

        {filteredPosts.length === 0 && (
          <div className="blog-empty">
            <Search size={27} />

            <h3>No articles found.</h3>

            <p>
              Try another search term or select a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedCategory('All');
              }}
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="blog-explorer-bottom">
          <span>END OF COLLECTION</span>
          <span>{filteredPosts.length} ARTICLES SHOWN</span>
        </div>

      </section>

      {/* CLOSING */}

      <section className="blog-closing">
        <span>ALWAYS SOMETHING NEW TO DISCOVER</span>

        <h2>
          Learning never
          <span> really ends.</span>
        </h2>
      </section>

    </main>
  );
}

export default Blog;
