// // import React, { useState, useEffect } from "react";
// // import Head from "next/head";
// // import Link from "next/link";
// // import { useRouter } from "next/router";
// // import { 
// //   getAllCapabilitySubCategories, 
// //   getAllSubcategoryCMS, 
// //   getAllNews, 
// //   IMG_URL 
// // } from "../../../services/authService";

// // export default function SubCategoryDetail() {
// //   const router = useRouter();
// //   const { slug: type } = router.query;

// //   const [selectedCategory, setSelectedCategory] = useState(null);
// //   const [relatedSubcategories, setRelatedSubcategories] = useState([]);
// //   const [relatedCapabilities, setRelatedCapabilities] = useState([]);
// //   const [newsList, setNewsList] = useState([]);
// //   const [subCmsData, setSubCmsData] = useState(null);
// //   const [loading, setLoading] = useState(true);

// //   // 1. Title se Slug banane ke liye helper function
// //   const createSlug = (text) => {
// //     return text?.toLowerCase().trim()
// //       .replace(/\s+/g, '-')           // Space ko dash (-) me badlo
// //       .replace(/[^\w-]+/g, '')       // Special characters hatao
// //       .replace(/--+/g, '-');         // Double dash hatao
// //   };

// //   // HTML content se unwanted spaces hatane ke liye
// //   const cleanHTML = (html) => {
// //     if (!html) return "";
// //     return html.replace(/&nbsp;/g, ' ');
// //   };

// //   useEffect(() => {
// //     async function fetchCategories() {
// //       if (!type) return;
// //       setLoading(true);
// //       try {
// //         const res = await getAllCapabilitySubCategories();
// //         const cmsRes = await getAllSubcategoryCMS();
// //         const newsRes = await getAllNews();

// //         if (newsRes?.success || newsRes?.status) {
// //           setNewsList(newsRes.data.slice(0, 3));
// //         }

// //         if (res?.data) {
// //           const selected = res.data.find(item => item.subcategoryName?.toLowerCase().replace(/\s+/g, "-") === type);
// //           if (!selected) return;
// //           setSelectedCategory(selected);

// //           if (cmsRes?.success && cmsRes.data) {
// //             const matchedCMS = cmsRes.data.find(cms => Number(cms.subcategoryId) === Number(selected.id));
// //             setSubCmsData(matchedCMS || null);
// //           }
// //           const focusItems = res.data.filter(item => item.categoryName === selected.categoryName && item.id !== selected.id);
// //           setRelatedSubcategories(focusItems);
// //           const otherCats = res.data.filter(item => item.categoryName !== selected.categoryName);
// //           const uniqueCapabilities = [...new Map(otherCats.map((item) => [item.categoryName, item])).values()];
// //           setRelatedCapabilities(uniqueCapabilities.slice(0, 6));
// //         }
// //       } catch (err) { console.error(err); } finally { setLoading(false); }
// //     }
// //     fetchCategories();
// //   }, [type]);

// //   if (loading) return <div className="p-5 text-center"><div className="spinner-border text-warning"></div></div>;
// //   if (!selectedCategory) return null;

// //   const bannerUrl = selectedCategory.bannerImage?.startsWith("uploads")
// //     ? `${IMG_URL}/${selectedCategory.bannerImage}` : selectedCategory.bannerImage;

// //   return (
// //     <>
// //       <Head><title>{selectedCategory.subcategoryName} | Core Law</title></Head>

// //       {/* HERO SECTION */}
// //       <div 
// //         className="d-flex align-items-center justify-content-center text-center text-white" 
// //         style={{ 
// //             height: '450px', 
// //             backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${bannerUrl})`, 
// //             backgroundSize: 'cover', 
// //             backgroundPosition: 'center',
// //             marginTop: '-80px' 
// //         }}
// //       >
// //         <div className="container pt-5 mt-5">
// //           <div className="text-start mb-3">
// //              <button onClick={() => router.back()} className="btn btn-link text-white text-decoration-none p-0 fw-bold">
// //                 <i className="bi bi-arrow-left me-2"></i> BACK
// //              </button>
// //           </div>
// //           <h1 className="display-3 fw-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>{selectedCategory.subcategoryName}</h1>
// //           <Link href="/attorneys">
// //             <a className="btn btn-outline-warning rounded-0 px-4 py-2 fw-bold text-white border-2">
// //                 MEET THE TEAM <i className="bi bi-chevron-right ms-1"></i>
// //             </a>
// //           </Link>
// //         </div>
// //       </div>

      
     

// //       {/* 2. DESCRIPTION BOX */}
// //       <div className="container py-5">
// //         <div className="row justify-content-center">
// //           <div className="col-lg-10 overflow-hidden">
// //             <div className="p-4 bg-white border-top border-warning border-4 shadow-sm custom-cms-box">
// //               {subCmsData ? (
// //                 <div 
// //                   dangerouslySetInnerHTML={{ __html: cleanHTML(subCmsData.content || subCmsData.textEditorContent) }} 
// //                 />
// //               ) : (
// //                 <p className="lead fs-5 text-muted mb-0">{selectedCategory.description}</p>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* NEWS SECTION - Updated to use Slug navigation */}
// //       <div className="bg-dark py-5 text-white mt-5">
// //         <div className="container">
// //           <h2 className="fw-bold mb-5" style={{ fontFamily: 'Georgia, serif' }}>News, Insights & Events</h2>
// //           <div className="row">
// //             {newsList.length > 0 ? newsList.map((news) => (
// //               <div key={news.id} className="col-12 mb-4">
// //                 <div className="small text-uppercase mb-1 text-warning opacity-75">
// //                    {new Date(news.createdAt).toLocaleDateString()} • News
// //                 </div>
// //                 {/* Yahan ID ki jagah Slug use kiya hai */}
// //                 <Link href={`/news/${createSlug(news.title)}`}>
// //                     <a className="text-decoration-none">
// //                         <h4 className="text-warning mb-3 clickable-title">{news.title}</h4>
// //                     </a>
// //                 </Link>
// //                 <hr className="border-secondary opacity-25" />
// //               </div>
// //             )) : <p className="text-muted">No recent news available.</p>}
// //           </div>
// //         </div>
// //       </div>

// //       {/* RELATED SECTION */}
// //       <div className="container py-5 mb-5 text-center">
// //         <h3 className="fw-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>Related Capabilities</h3>
// //         <div className="d-flex flex-wrap gap-2 justify-content-center">
// //           {relatedCapabilities.map((cap) => (
// //             <Link key={cap.id} href={`/capability/${cap.categoryName.toLowerCase().replace(/\s+/g, "-")}`}>
// //                 <a className="btn btn-light border px-4 py-2 rounded-0">{cap.categoryName}</a>
// //             </Link>
// //           ))}
// //         </div>
// //       </div>

// //       <style jsx>{`
// //         .areas-grid { display: grid; grid-template-columns: repeat(2, auto); gap: 12px 40px; justify-content: center; margin-top: 30px; }
// //         .area-item { display: flex; align-items: center; }
// //         .bullet { color: #de9f57; font-size: 1.5rem; margin-right: 10px; }
// //         .area-link { color: #de9f57; text-decoration: underline; font-size: 1.1rem; }
// //         .custom-cms-box { line-height: 1.8; color: #444; width: 100%; max-width: 100%; overflow-wrap: break-word; word-wrap: break-word; word-break: normal; white-space: normal !important; }
// //         .custom-cms-box :global(p) { margin-bottom: 1.5rem; max-width: 100%; word-wrap: break-word; }
// //         .custom-cms-box :global(img) { max-width: 100% !important; height: auto !important; }
// //         .clickable-title { font-family: 'Georgia', serif; cursor: pointer; transition: 0.2s; }
// //         .clickable-title:hover { opacity: 0.8; }
// //         @media (max-width: 768px) { .areas-grid { grid-template-columns: 1fr; } .area-item { justify-content: center; } }
// //       `}</style>
// //     </>
// //   );
// // }

// import React, { useState, useEffect } from "react";
// import Head from "next/head";
// import Link from "next/link";
// import { useRouter } from "next/router";
// import { 
//   getAllCapabilitySubCategories, 
//   getAllSubcategoryCMS, 
//   getAllNews, 
//   IMG_URL 
// } from "../../../services/authService";

// export default function SubCategoryDetail() {
//   const router = useRouter();
//   const { slug } = router.query; // Next.js folder structure ke hisaab se yahan 'slug' aayega

//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [relatedSubcategories, setRelatedSubcategories] = useState([]);
//   const [relatedCapabilities, setRelatedCapabilities] = useState([]);
//   const [newsList, setNewsList] = useState([]);
//   const [subCmsData, setSubCmsData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // 1. Slug function: Isse hum name ko URL format mein badalke match karenge
//   const createSlug = (text) => {
//     if (!text) return '';
//     return text
//       .toLowerCase()
//       .trim()
//       .replace(/&/g, 'and')          // '&' ko 'and' banaye
//       .replace(/[^a-z0-9 -]/g, '')   // Special characters hataye
//       .replace(/\s+/g, '-')          // Spaces ko dash banaye
//       .replace(/-+/g, '-');          // Double dash (--) ko single (-) banaye
//   };

//   const cleanHTML = (html) => {
//     if (!html) return "";
//     return html.replace(/&nbsp;/g, ' ');
//   };

//   useEffect(() => {
//     // Jab tak slug (URL se) nahi milta, tab tak fetch na karein
//     if (!slug) return;

//     async function fetchSubCategoryData() {
//       setLoading(true);
//       try {
//         const [subRes, cmsRes, newsRes] = await Promise.all([
//           getAllCapabilitySubCategories(),
//           getAllSubcategoryCMS(),
//           getAllNews()
//         ]);

//         if (subRes?.data) {
//           const allSubs = subRes.data;

//           // MATCHING LOGIC: URL ke slug ko database ke subcategoryName se match karna
//           const selected = allSubs.find(item => createSlug(item.subcategoryName) === slug);

//           if (selected) {
//             setSelectedCategory(selected);

//             // 2. CMS Data: Subcategory ID ke base par content find karein
//             if (cmsRes?.success && cmsRes.data) {
//               const matchedCMS = cmsRes.data.find(cms => Number(cms.subcategoryId) === Number(selected.id));
//               setSubCmsData(matchedCMS || null);
//             }

//             // 3. Related Subcategories: Same category ki baki subcategories
//             const focusItems = allSubs.filter(item => 
//               item.categoryName === selected.categoryName && item.id !== selected.id
//             );
//             setRelatedSubcategories(focusItems);

//             // 4. Related Capabilities: Doosri Categories dikhane ke liye
//             const otherCats = allSubs.filter(item => item.categoryName !== selected.categoryName);
//             const uniqueCapabilities = [...new Map(otherCats.map((item) => [item.categoryName, item])).values()];
//             setRelatedCapabilities(uniqueCapabilities.slice(0, 6));
//           }
//         }

//         if (newsRes?.success || newsRes?.status) {
//           setNewsList(newsRes.data.slice(0, 3));
//         }

//       } catch (err) { 
//         console.error("SubCategory Fetch Error:", err); 
//       } finally { 
//         setLoading(false); 
//       }
//     }

//     fetchSubCategoryData();
//   }, [slug]);

//   if (loading) return <div className="p-5 text-center"><div className="spinner-border text-warning"></div></div>;

//   // Agar category nahi mili toh user ko feedback dein
//   if (!selectedCategory) return (
//     <div className="container py-5 text-center">
//       <h3>Sub-Category Details Not Found</h3>
//       <p className="text-muted">Requested Slug: {slug}</p>
//       <Link href="/capability"><a className="btn btn-warning">Back to Capabilities</a></Link>
//     </div>
//   );

//   const bannerUrl = selectedCategory.bannerImage?.startsWith("uploads")
//     ? `${IMG_URL}/${selectedCategory.bannerImage}` : selectedCategory.bannerImage;

//   return (
//     <>
//       <Head><title>{selectedCategory.subcategoryName} | Core Law</title></Head>

//       {/* HERO SECTION */}
//       <div 
//         className="d-flex align-items-center justify-content-center text-center text-white" 
//         style={{ 
//             height: '450px', 
//             backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${bannerUrl})`, 
//             backgroundSize: 'cover', 
//             backgroundPosition: 'center',
//             marginTop: '-80px' 
//         }}
//       >
//         <div className="container pt-5 mt-5">
//           <div className="text-start mb-3">
//              <button onClick={() => router.back()} className="btn btn-link text-white text-decoration-none p-0 fw-bold">
//                 <i className="bi bi-arrow-left me-2"></i> BACK
//              </button>
//           </div>
//           <h1 className="display-3 fw-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>{selectedCategory.subcategoryName}</h1>
//           <Link href="/attorneys">
//             <a className="btn btn-outline-warning rounded-0 px-4 py-2 fw-bold text-white border-2">MEET THE TEAM</a>
//           </Link>
//         </div>
//       </div>

//       {/* DESCRIPTION BOX */}
//       <div className="container py-5">
//         <div className="row justify-content-center">
//           <div className="col-lg-10">
//             <div className="p-4 bg-white border-top border-warning border-4 shadow-sm custom-cms-box">
//               {subCmsData ? (
//                 <div dangerouslySetInnerHTML={{ __html: cleanHTML(subCmsData.content || subCmsData.textEditorContent) }} />
//               ) : (
//                 <div dangerouslySetInnerHTML={{ __html: cleanHTML(selectedCategory.description) }} />
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* NEWS SECTION */}
//       <div className="bg-dark py-5 text-white mt-5">
//         <div className="container">
//           <h2 className="fw-bold mb-5" style={{ fontFamily: 'Georgia, serif' }}>News, Insights & Events</h2>
//           <div className="row">
//             {newsList.length > 0 ? newsList.map((news) => (
//               <div key={news.id} className="col-12 mb-4">
//                 <div className="small text-uppercase mb-1 text-warning opacity-75">
//                    {new Date(news.createdAt).toLocaleDateString()}
//                 </div>
//                 <Link href={`/news/${createSlug(news.title)}`}>
//                     <a className="text-decoration-none">
//                         <h4 className="text-warning mb-3 clickable-title">{news.title}</h4>
//                     </a>
//                 </Link>
//                 <hr className="border-secondary opacity-25" />
//               </div>
//             )) : <p className="text-muted">No recent news available.</p>}
//           </div>
//         </div>
//       </div>

//       {/* RELATED SECTION */}
//       <div className="container py-5 mb-5 text-center">
//         <h3 className="fw-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>Related Capabilities</h3>
//         <div className="d-flex flex-wrap gap-2 justify-content-center">
//           {relatedCapabilities.map((cap) => (
//             <Link key={cap.id} href={`/capability/${createSlug(cap.categoryName)}`}>
//                 <a className="btn btn-light border px-4 py-2 rounded-0">{cap.categoryName}</a>
//             </Link>
//           ))}
//         </div>
//       </div>

//       <style jsx>{`
//         .custom-cms-box { line-height: 1.8; color: #333; }
//         .clickable-title:hover { opacity: 0.8; }
//         @media (max-width: 768px) { .display-3 { font-size: 2.5rem; } }
//       `}</style>
//     </>
//   );
// }


import React, { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { 
  getAllCapabilitySubCategories, 
  getAllSubcategoryCMS, 
  getAllNews, 
  IMG_URL 
} from "../../../services/authService";

export default function SubCategoryDetail() {
  const router = useRouter();
  const { slug } = router.query;

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [relatedSubcategories, setRelatedSubcategories] = useState([]);
  const [relatedCapabilities, setRelatedCapabilities] = useState([]);
  const [newsList, setNewsList] = useState([]);
  const [subCmsData, setSubCmsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("News"); // Image ke hisaab se default tab

  const createSlug = (text) => {
    if (!text) return '';
    return text.toLowerCase().trim().replace(/&/g, 'and').replace(/[^a-z0-9 -]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
  };

  const cleanHTML = (html) => html ? html.replace(/&nbsp;/g, ' ') : "";

  useEffect(() => {
    if (!slug) return;

    async function fetchSubCategoryData() {
      setLoading(true);
      try {
        const [subRes, cmsRes, newsRes] = await Promise.all([
          getAllCapabilitySubCategories(),
          getAllSubcategoryCMS(),
          getAllNews()
        ]);

        if (subRes?.data) {
          const allSubs = subRes.data;
          const selected = allSubs.find(item => createSlug(item.subcategoryName) === slug);

          if (selected) {
            setSelectedCategory(selected);
            if (cmsRes?.success && cmsRes.data) {
              const matchedCMS = cmsRes.data.find(cms => Number(cms.subcategoryId) === Number(selected.id));
              setSubCmsData(matchedCMS || null);
            }
            const focusItems = allSubs.filter(item => item.categoryName === selected.categoryName && item.id !== selected.id);
            setRelatedSubcategories(focusItems);
            const otherCats = allSubs.filter(item => item.categoryName !== selected.categoryName);
            const uniqueCapabilities = [...new Map(otherCats.map((item) => [item.categoryName, item])).values()];
            setRelatedCapabilities(uniqueCapabilities.slice(0, 10));
          }
        }
        if (newsRes?.success || newsRes?.status) {
          setNewsList(newsRes.data || []);
        }
      } catch (err) { console.error(err); } 
      finally { setLoading(false); }
    }
    fetchSubCategoryData();
  }, [slug]);

  if (loading) return <div className="p-5 text-center"><div className="spinner-border text-warning"></div></div>;
  if (!selectedCategory) return null;

  const bannerUrl = selectedCategory.bannerImage?.startsWith("uploads")
    ? `${IMG_URL}/${selectedCategory.bannerImage}` : selectedCategory.bannerImage;

  return (
    <>
      <Head>
        <title>{selectedCategory.subcategoryName} | Core Law</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />
      </Head>

      {/* --- HERO SECTION --- */}
      <div 
        className="d-flex align-items-center justify-content-center text-center text-white" 
        style={{ 
          height: '420px', 
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${bannerUrl})`, 
          backgroundSize: 'cover', backgroundPosition: 'center'
        }}
      >
        <div className="container">
          <h1 className="display-3 mb-5 fw-normal" style={{ fontFamily: 'serif' }}>{selectedCategory.subcategoryName}</h1>
          <div className="d-flex justify-content-center gap-3">
             <button onClick={() => router.back()} className="btn rounded-0 px-4 py-2 fw-bold text-white border border-white" style={{ fontSize: '0.75rem' }}>&lt; BACK</button>
             <Link href="/attorneys">
               <a className="btn rounded-0 px-4 py-2 fw-bold text-white border border-white" style={{ fontSize: '0.75rem' }}>MEET THE TEAM &gt;</a>
             </Link>
          </div>
        </div>
      </div>

      {/* --- MAIN BODY SECTION --- */}
      <div className="container py-5">
        <div className="row g-5">
          

          {/* Content Area */}
          <div className="col-lg-9 ps-5">
            <div className="mb-5 ps-5" style={{ fontSize: '1.05rem', lineHeight: '1.8', color: '#333', marginLeft:"80px                                                                        " }}>
              {subCmsData ? (
                <div dangerouslySetInnerHTML={{ __html: cleanHTML(subCmsData.content || subCmsData.textEditorContent) }} />
              ) : (
                <div dangerouslySetInnerHTML={{ __html: cleanHTML(selectedCategory.description) }} />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* --- NEWS SECTION (DARK) --- */}
      <div className="py-5" style={{ backgroundColor: '#1a1a1a' }}>
        <div className="container py-4">
          <div className="row justify-content-end">
            <div className="col-lg-9">
              <h2 className="display-5 text-white mb-5" style={{ fontFamily: 'serif' }}>News, Insights & Events</h2>
              
              <div className="d-flex flex-wrap border-bottom border-secondary mb-5 pb-0 gap-4">
                 {["News", "Insights"].map((tab) => (
                   <span 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`fw-bold pb-2 cursor-pointer ${activeTab === tab ? "text-info border-bottom border-3 border-info" : "text-white-50"}`}
                    style={{ cursor: 'pointer', fontSize: '0.9rem' }}
                   >
                     {tab}
                   </span>
                 ))}
              </div>

              <div className="row">
                {newsList.slice(0, 4).map((item, idx) => (
                  <div key={idx} className="col-12 mb-5">
                    <div className="small fw-bold text-white-50 mb-2">
                       {new Date(item.createdAt).toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })} <span className="mx-2">|</span> PRESS RELEASE
                    </div>
                    
                    <div className="d-flex align-items-start justify-content-between">
                      <div className="col-lg-9 p-0">
                        <Link href={`/news/${createSlug(item.title)}`}>
                          <a className="text-decoration-none"><h3 style={{ color: '#be9144', fontFamily: 'serif', fontWeight: '500' }}>{item.title}</h3></a>
                        </Link>
                      </div>
                      <div className="d-none d-md-flex align-items-center text-white-50 small mt-2">
                        <div style={{ width: '40px', height: '1px', backgroundColor: '#444', marginRight: '10px' }}></div>
                        <span>14 min read</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-4"><a href="#" className="text-decoration-none fw-bold" style={{ color: '#00a3e0' }}>View More +</a></div>
            </div>
          </div>
        </div>
      </div>

      {/* --- RELATED CAPABILITIES SECTION --- */}
      <div className="container py-5 mt-5">
        <div className="row justify-content-end">
          <div className="col-lg-9">
            <h3 className="display-4 mb-5" style={{ fontFamily: 'serif', color: 'black', fontWeight: '300', marginRight : "50px"}}>Related Capabilities</h3>
            <div className="row row-cols-1 row-cols-md-2 g-3">
              {relatedCapabilities.map((cap) => (
                <div key={cap.id} className="col d-flex align-items-baseline">
                  <span style={{ color: '#a67c33', marginRight: '10px' }}>•</span>
                  <Link href={`/capability/${createSlug(cap.categoryName)}`}>
                    <a className="text-decoration-none" style={{ color: '#a67c33', fontSize: '0.95rem' }}>{cap.categoryName}</a>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}