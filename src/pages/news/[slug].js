import React, { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { 
  getAllNews, 
  IMG_URL 
} from "../../services/authService";

export default function NewsDetail() {
  const router = useRouter();
  const { slug } = router.query;

  const [newsItem, setNewsItem] = useState(null);
  const [relatedNews, setRelatedNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [socialLinks, setSocialLinks] = useState({});

  const createSlug = (text) => text?.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\w-]+/g, '').replace(/--+/g, '-');

  const cleanHTML = (html) => {
    if (!html) return "";
    return html.replace(/&nbsp;/g, ' ');
  };

  useEffect(() => {
    async function fetchData() {
      if (!slug) return;
      setLoading(true);
      try {
        const res = await getAllNews();
        if (res?.status && res.data) {
          const matched = res.data.find(item => createSlug(item.title) === slug);
          
          if (matched) {
            setNewsItem(matched);
            // Dynamic Social Links Parsing
            try {
              const parsedSocial = matched.socialLinks ? JSON.parse(matched.socialLinks) : {};
              setSocialLinks(parsedSocial);
            } catch (e) {
              console.error("Social links parse error", e);
            }
            setRelatedNews(res.data.filter(n => n.id !== matched.id).slice(0, 3));
          }
        }
      } catch (err) {
        console.error("❌ Error fetching news detail:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [slug]);

  if (loading) return <div className="p-5 text-center"><div className="spinner-border text-warning"></div></div>;
  if (!newsItem) return <div className="p-5 text-center">News not found.</div>;

  const formattedDate = new Date(newsItem.date).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric'
  });

  return (
    <>
      <Head><title>{newsItem.title} | Core Law News</title></Head>

      {/* 1. DARK HERO SECTION - Adjusted Spacing */}
      <div className="bg-dark text-white" style={{ marginTop: '-50px', paddingTop: '140px', paddingBottom: '60px', minHeight: '400px' }}>
        <div className="container">
          {/* BACK BUTTON */}
          <div className="mb-4">
             <button onClick={() => router.back()} className="btn btn-link text-white text-decoration-none p-0 fw-bold small">
                <i className="bi bi-arrow-left me-2"></i> BACK TO NEWS
             </button>
          </div>

          <div className="small text-uppercase fw-bold mb-3 opacity-75" style={{ letterSpacing: '1px' }}>
            {formattedDate} <span className="mx-2">|</span> PRESS RELEASE
          </div>

          <h1 className="display-4 fw-bold font-serif mb-5" style={{ lineHeight: '1.2' }}>
            {newsItem.title}
          </h1>

          <div className="row g-4 mt-2 border-top border-secondary pt-4">
            <div className="col-md-3 col-6">
              <p className="small text-secondary text-uppercase mb-1 fw-bold">Related Professionals</p>
              <Link href="/professionals"><a className="text-warning text-decoration-none small">View Professionals</a></Link>
            </div>
            <div className="col-md-3 col-6">
              <p className="small text-secondary text-uppercase mb-1 fw-bold">Capabilities</p>
              <Link href="/capabilities"><a className="text-warning text-decoration-none small">Corporate / M&A</a></Link>
            </div>
            <div className="col-md-3 col-6">
              <p className="small text-secondary text-uppercase mb-1 fw-bold">Offices</p>
              <Link href="/locations"><a className="text-warning text-decoration-none small">Global Offices</a></Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN BODY SECTION */}
      <div className="container py-5 mt-4">
        <div className="row">
          
          {/* SHARE SIDEBAR (Left) - Dynamic Links */}
          <div className="col-lg-1 col-md-2 d-none d-md-block">
             <div className="sticky-top" style={{ top: '120px' }}>
                <p className="small fw-bold text-muted text-uppercase mb-3" style={{ fontSize: '0.7rem' }}>Share</p>
                <div className="d-flex flex-column gap-4 fs-4 text-secondary">
                  {socialLinks.linkedin && (
                    <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="text-secondary"><i className="bi bi-linkedin share-icon"></i></a>
                  )}
                  {socialLinks.twitter && (
                    <a href={socialLinks.twitter} target="_blank" rel="noreferrer" className="text-secondary"><i className="bi bi-twitter-x share-icon"></i></a>
                  )}
                  {socialLinks.facebook && (
                    <a href={socialLinks.facebook} target="_blank" rel="noreferrer" className="text-secondary"><i className="bi bi-facebook share-icon"></i></a>
                  )}
                  <a href={`mailto:?subject=${newsItem.title}`} className="text-secondary"><i className="bi bi-envelope-fill share-icon"></i></a>
                  <i className="bi bi-printer-fill share-icon" onClick={() => window.print()}></i>
                </div>
             </div>
          </div>

          {/* ARTICLE CONTENT (Center) */}
          <div className="col-lg-8 col-md-10 offset-lg-1">
            <div className="article-content">
              <p className="fw-bold mb-4">
                LOCATION – {formattedDate} – 
                <span className="fw-normal ms-2">Core Law global attorneys advised on the key developments surrounding {newsItem.title}.</span>
              </p>

              <div 
                className="article-text-render"
                dangerouslySetInnerHTML={{ __html: cleanHTML(newsItem.textEditor) }} 
              />
            </div>
          </div>

        </div>
      </div>

      {/* 3. RELATED NEWS SECTION */}
      <div className="bg-dark text-white py-5 mt-5">
        <div className="container">
          <h2 className="font-serif fw-bold mb-5 border-bottom border-secondary pb-3">You May Also Be Interested In:</h2>
          
          <div className="row">
            {relatedNews.length > 0 ? relatedNews.map((item) => (
              <div key={item.id} className="col-12 mb-5">
                <div className="small text-secondary text-uppercase mb-2">
                  {new Date(item.date).toLocaleDateString()} | MEDIA COVERAGE
                </div>
                <Link href={`/news/${createSlug(item.title)}`}>
                  <a className="text-decoration-none"><h4 className="text-warning font-serif hover-white mb-2">{item.title}</h4></a>
                </Link>
                <div className="small opacity-50 text-white">less than a min read</div>
                <hr className="border-secondary opacity-25 mt-4" />
              </div>
            )) : <p className="text-muted">No related news found.</p>}
          </div>
        </div>
      </div>

      <style jsx>{`
        .font-serif { font-family: 'Georgia', serif; }
        .share-icon { cursor: pointer; transition: 0.3s; }
        .share-icon:hover { color: #de9f57 !important; }
        .hover-white:hover { color: #fff !important; }
        
        .article-text-render {
          font-size: 1.15rem;
          line-height: 1.8;
          color: #333;
          word-wrap: break-word;
        }
        
        .article-text-render :global(p) {
          margin-bottom: 1.5rem;
          text-align: justify;
        }

        .article-text-render :global(a) {
          color: #de9f57;
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .display-4 { font-size: 2.2rem; }
        }
      `}</style>
    </>
  );
}