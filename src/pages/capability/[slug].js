

// // // import React, { useState, useEffect } from "react";
// // // import Head from "next/head";
// // // import Link from "next/link";
// // // import { useRouter } from "next/router";
// // // import { 
// // //   getAllCapabilitySubCategories, 
// // //   getAllCapabilityCategoryCMS, 
// // //   getAllNews, 
// // //   IMG_URL 
// // // } from "../../services/authService";

// // // export default function CapabilityDetail() {
// // //   const router = useRouter();
// // //   const { slug: type } = router.query;

// // //   const [selectedCategory, setSelectedCategory] = useState(null);
// // //   const [cmsData, setCmsData] = useState(null);
// // //   const [areaOfFocusList, setAreaOfFocusList] = useState([]); 
// // //   const [relatedCapabilities, setRelatedCapabilities] = useState([]);
// // //   const [newsList, setNewsList] = useState([]);
// // //   const [loading, setLoading] = useState(true);

// // //   const cleanHTML = (html) => {
// // //     if (!html) return "";
// // //     return html.replace(/&nbsp;/g, ' ');
// // //   };

// // //   useEffect(() => {
// // //     async function fetchData() {
// // //       if (!type) return;
// // //       setLoading(true);
// // //       try {
// // //         const res = await getAllCapabilitySubCategories();
// // //         const cmsRes = await getAllCapabilityCategoryCMS();
// // //         const newsRes = await getAllNews();

// // //         if (newsRes?.success || newsRes?.status) {
// // //           setNewsList(newsRes.data.slice(0, 3)); 
// // //         }

// // //         if (res?.data) {
// // //           const matched = res.data.find(cat => 
// // //             cat.categoryName?.toLowerCase().replace(/\s+/g, "-") === type
// // //           );
// // //           const current = matched || res.data[0];
// // //           setSelectedCategory(current);

// // //           const otherCats = res.data.filter((item) => item.categoryName !== current.categoryName);
// // //           const uniqueCapabilities = [...new Map(otherCats.map((item) => [item.categoryName, item])).values()];
// // //           setRelatedCapabilities(uniqueCapabilities.slice(0, 6));

// // //           if (cmsRes?.success && cmsRes.data) {
// // //             const matchedCMS = cmsRes.data.find(cms => Number(cms.categoryId) === Number(current.categoryId));
// // //             if (matchedCMS) {
// // //               setCmsData(matchedCMS);
// // //               if (matchedCMS.subcategoryIds) {
// // //                 const subList = res.data.filter(sub => matchedCMS.subcategoryIds.includes(Number(sub.id)));
// // //                 setAreaOfFocusList(subList);
// // //               } else {
// // //                 setAreaOfFocusList(res.data.filter(sub => Number(sub.categoryId) === Number(current.categoryId)));
// // //               }
// // //             } else {
// // //               setAreaOfFocusList(res.data.filter(sub => Number(sub.categoryId) === Number(current.categoryId)));
// // //             }
// // //           }
// // //         }
// // //       } catch (err) { console.error(err); } finally { setLoading(false); }
// // //     }
// // //     fetchData();
// // //   }, [type]);

// // //   if (loading) return <div className="p-5 text-center"><div className="spinner-border text-warning"></div></div>;
// // //   if (!selectedCategory) return null;

// // //   const bannerUrl = selectedCategory.bannerImage?.startsWith("uploads")
// // //     ? `${IMG_URL}/${selectedCategory.bannerImage}` : selectedCategory.bannerImage;

// // //   return (
// // //     <>
// // //       <Head><title>{selectedCategory.categoryName} | Core Law</title></Head>

// // //       {/* HERO SECTION */}
// // //       <div 
// // //         className="d-flex align-items-center justify-content-center text-center text-white" 
// // //         style={{ 
// // //             height: '450px', 
// // //             backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${bannerUrl})`, 
// // //             backgroundSize: 'cover', 
// // //             backgroundPosition: 'center',
// // //             marginTop: '-80px' 
// // //         }}
// // //       >
// // //         <div className="container pt-5 mt-5">
// // //           {/* Back Button */}
// // //           <div className="text-start mb-3">
// // //              <button onClick={() => router.back()} className="btn btn-link text-white text-decoration-none p-0 fw-bold">
// // //                 <i className="bi bi-arrow-left me-2"></i> BACK
// // //              </button>
// // //           </div>
// // //           <h1 className="display-3 fw-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>{selectedCategory.categoryName}</h1>
// // //           <Link href="/attorneys">
// // //             <a className="btn btn-outline-warning rounded-0 px-4 py-2 fw-bold text-white border-2">
// // //                 MEET THE TEAM <i className="bi bi-chevron-right ms-1"></i>
// // //             </a>
// // //           </Link>
// // //         </div>
// // //       </div>

// // //       {/* 1. AREA OF FOCUS */}
// // //       <div className="container py-5 text-center bg-light rounded mt-5 shadow-sm">
// // //         <h3 className="fw-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>Area of Focus</h3>
// // //         <div className="areas-grid">
// // //           {areaOfFocusList.map((sub) => (
// // //             <div key={sub.id} className="area-item">
// // //               <span className="bullet">•</span>
// // //               <Link href={`/capability/area-detail/${sub.subcategoryName.toLowerCase().replace(/\s+/g, "-")}`}>
// // //                 <a className="area-link">{sub.subcategoryName}</a>
// // //               </Link>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </div>

// // //       {/* 2. DESCRIPTION BOX */}
// // //       <div className="container py-5">
// // //         <div className="row justify-content-center">
// // //           <div className="col-lg-10">
// // //             {cmsData ? (
// // //               <div 
// // //                 className="p-4 bg-white border-top border-warning border-4 shadow-sm custom-cms-box"
// // //                 dangerouslySetInnerHTML={{ __html: cleanHTML(cmsData.content) }} 
// // //               />
// // //             ) : (
// // //               <div className="text-center py-4 p-4 bg-white shadow-sm border-top border-warning border-4">
// // //                 <p className="lead fs-5 text-muted mb-0">{selectedCategory.description}</p>
// // //               </div>
// // //             )}
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* NEWS SECTION */}
// // //       <div className="bg-dark py-5 text-white mt-5">
// // //         <div className="container">
// // //           <h2 className="fw-bold mb-5" style={{ fontFamily: 'Georgia, serif' }}>News, Insights & Events</h2>
// // //           <div className="row">
// // //             {newsList.length > 0 ? newsList.map((news) => (
// // //               <div key={news.id} className="col-12 mb-4">
// // //                 <div className="small text-uppercase mb-1 text-warning opacity-75">
// // //                     {new Date(news.createdAt).toLocaleDateString()} • {news.category || 'Legal Update'}
// // //                 </div>
// // //                 <Link href={`/news/${news.id}`}>
// // //                     <a className="text-decoration-none"><h4 className="text-warning mb-3 clickable-title">{news.title}</h4></a>
// // //                 </Link>
// // //                 <hr className="border-secondary opacity-25" />
// // //               </div>
// // //             )) : <p className="text-muted">No recent news available.</p>}
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* RELATED SECTION */}
// // //       <div className="container py-5 mb-5 text-center">
// // //         <h3 className="fw-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>Related Capabilities</h3>
// // //         <div className="d-flex flex-wrap gap-2 justify-content-center">
// // //           {relatedCapabilities.map((cap) => (
// // //             <Link key={cap.id} href={`/capability/${cap.categoryName.toLowerCase().replace(/\s+/g, "-")}`}>
// // //                 <a className="btn btn-light border px-4 py-2 rounded-0">{cap.categoryName}</a>
// // //             </Link>
// // //           ))}
// // //         </div>
// // //       </div>

// // //       <style jsx>{`
// // //         .areas-grid { display: grid; grid-template-columns: repeat(2, auto); gap: 12px 40px; justify-content: center; margin-top: 30px; }
// // //         .area-item { display: flex; align-items: center; }
// // //         .bullet { color: #de9f57; font-size: 1.5rem; margin-right: 10px; }
// // //         .area-link { color: #de9f57; text-decoration: underline; font-size: 1.1rem; transition: 0.3s; }
// // //         .custom-cms-box { line-height: 1.8; color: #333; word-wrap: break-word; overflow-wrap: break-word; white-space: normal !important; }
// // //         .clickable-title { font-family: 'Georgia', serif; cursor: pointer; transition: 0.2s; }
// // //         .clickable-title:hover { opacity: 0.8; }
// // //         @media (max-width: 768px) { .areas-grid { grid-template-columns: 1fr; } .area-item { justify-content: center; } }
// // //       `}</style>
// // //     </>
// // //   );
// // // }

// // import React, { useState, useEffect } from "react";
// // import Head from "next/head";
// // import Link from "next/link";
// // import { useRouter } from "next/router";
// // import { 
// //   getAllCapabilitySubCategories, 
// //   getAllCapabilityCategoryCMS, 
// //   getAllNews, 
// //   IMG_URL 
// // } from "../../services/authService";

// // export default function CapabilityDetail() {
// //   const router = useRouter();
// //   const { slug: type } = router.query;

// //   const [selectedCategory, setSelectedCategory] = useState(null);
// //   const [cmsData, setCmsData] = useState(null);
// //   const [areaOfFocusList, setAreaOfFocusList] = useState([]); 
// //   const [relatedCapabilities, setRelatedCapabilities] = useState([]);
// //   const [newsList, setNewsList] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   // 1. Title se Slug banane ke liye helper function
// //   const createSlug = (text) => {
// //     return text?.toLowerCase().trim()
// //       .replace(/\s+/g, '-')           // Space ko dash (-) me badlo
// //       .replace(/[^\w-]+/g, '')       // Special characters hatao
// //       .replace(/--+/g, '-');         // Double dash hatao
// //   };

// //   const cleanHTML = (html) => {
// //     if (!html) return "";
// //     return html.replace(/&nbsp;/g, ' ');
// //   };

// //   useEffect(() => {
// //     async function fetchData() {
// //       if (!type) return;
// //       setLoading(true);
// //       try {
// //         const res = await getAllCapabilitySubCategories();
// //         const cmsRes = await getAllCapabilityCategoryCMS();
// //         const newsRes = await getAllNews();

// //         if (newsRes?.success || newsRes?.status) {
// //           setNewsList(newsRes.data.slice(0, 3)); 
// //         }

// //         if (res?.data) {
// //           const matched = res.data.find(cat => 
// //             cat.categoryName?.toLowerCase().replace(/\s+/g, "-") === type
// //           );
// //           const current = matched || res.data[0];
// //           setSelectedCategory(current);

// //           const otherCats = res.data.filter((item) => item.categoryName !== current.categoryName);
// //           const uniqueCapabilities = [...new Map(otherCats.map((item) => [item.categoryName, item])).values()];
// //           setRelatedCapabilities(uniqueCapabilities.slice(0, 6));

// //           if (cmsRes?.success && cmsRes.data) {
// //             const matchedCMS = cmsRes.data.find(cms => Number(cms.categoryId) === Number(current.categoryId));
// //             if (matchedCMS) {
// //               setCmsData(matchedCMS);
// //               if (matchedCMS.subcategoryIds) {
// //                 const subList = res.data.filter(sub => matchedCMS.subcategoryIds.includes(Number(sub.id)));
// //                 setAreaOfFocusList(subList);
// //               } else {
// //                 setAreaOfFocusList(res.data.filter(sub => Number(sub.categoryId) === Number(current.categoryId)));
// //               }
// //             } else {
// //               setAreaOfFocusList(res.data.filter(sub => Number(sub.categoryId) === Number(current.categoryId)));
// //             }
// //           }
// //         }
// //       } catch (err) { console.error(err); } finally { setLoading(false); }
// //     }
// //     fetchData();
// //   }, [type]);

// //   if (loading) return <div className="p-5 text-center"><div className="spinner-border text-warning"></div></div>;
// //   if (!selectedCategory) return null;

// //   const bannerUrl = selectedCategory.bannerImage?.startsWith("uploads")
// //     ? `${IMG_URL}/${selectedCategory.bannerImage}` : selectedCategory.bannerImage;

// //   return (
// //     <>
// //       <Head><title>{selectedCategory.categoryName} | Core Law</title></Head>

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
// //           {/* Back Button */}
// //           <div className="text-start mb-3">
// //              <button onClick={() => router.back()} className="btn btn-link text-white text-decoration-none p-0 fw-bold">
// //                 <i className="bi bi-arrow-left me-2"></i> BACK
// //              </button>
// //           </div>
// //           <h1 className="display-3 fw-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>{selectedCategory.categoryName}</h1>
// //           <Link href="/attorneys">
// //             <a className="btn btn-outline-warning rounded-0 px-4 py-2 fw-bold text-white border-2">
// //                 MEET THE TEAM <i className="bi bi-chevron-right ms-1"></i>
// //             </a>
// //           </Link>
// //         </div>
// //       </div>

// //       {/* 1. AREA OF FOCUS */}
// //       <div className="container py-5 text-center bg-light rounded mt-5 shadow-sm">
// //         <h3 className="fw-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>Area of Focus</h3>
// //         <div className="areas-grid">
// //           {areaOfFocusList.map((sub) => (
// //             <div key={sub.id} className="area-item">
// //               <span className="bullet">•</span>
// //               <Link href={`/capability/area-detail/${sub.subcategoryName.toLowerCase().replace(/\s+/g, "-")}`}>
// //                 <a className="area-link">{sub.subcategoryName}</a>
// //               </Link>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* 2. DESCRIPTION BOX */}
// //       <div className="container py-5">
// //         <div className="row justify-content-center">
// //           <div className="col-lg-10">
// //             {cmsData ? (
// //               <div 
// //                 className="p-4 bg-white border-top border-warning border-4 shadow-sm custom-cms-box"
// //                 dangerouslySetInnerHTML={{ __html: cleanHTML(cmsData.content) }} 
// //               />
// //             ) : (
// //               <div className="text-center py-4 p-4 bg-white shadow-sm border-top border-warning border-4">
// //                 <p className="lead fs-5 text-muted mb-0">{selectedCategory.description}</p>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>

// //       {/* NEWS SECTION - Updated to navigate using Slug */}
// //       <div className="bg-dark py-5 text-white mt-5">
// //         <div className="container">
// //           <h2 className="fw-bold mb-5" style={{ fontFamily: 'Georgia, serif' }}>News, Insights & Events</h2>
// //           <div className="row">
// //             {newsList.length > 0 ? newsList.map((news) => (
// //               <div key={news.id} className="col-12 mb-4">
// //                 <div className="small text-uppercase mb-1 text-warning opacity-75">
// //                     {new Date(news.createdAt).toLocaleDateString()} • {news.category || 'Legal Update'}
// //                 </div>
// //                 {/* Yahan Slug pass kiya hai */}
// //                 <Link href={`/news/${createSlug(news.title)}`}>
// //                     <a className="text-decoration-none">
// //                       <h4 className="text-warning mb-3 clickable-title">{news.title}</h4>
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
// //         .area-link { color: #de9f57; text-decoration: underline; font-size: 1.1rem; transition: 0.3s; }
// //         .custom-cms-box { line-height: 1.8; color: #333; word-wrap: break-word; overflow-wrap: break-word; white-space: normal !important; }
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
//   getAllCapabilityCategories, 
//   getAllCapabilitySubCategories, 
//   getAllCapabilityCategoryCMS, 
//   getAllNews, 
//   IMG_URL 
// } from "../../services/authService";

// export default function CapabilityDetail() {
//   const router = useRouter();
//   const { slug } = router.query;

//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [areaOfFocusList, setAreaOfFocusList] = useState([]);
//   const [cmsData, setCmsData] = useState(null);
//   const [relatedCapabilities, setRelatedCapabilities] = useState([]);
//   const [newsList, setNewsList] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Yeh function dono pages par SAME hona chahiye
//   const createSlug = (text) => {
//     if (!text) return '';
//     return text
//       .toLowerCase()
//       .trim()
//       .replace(/&/g, 'and') 
//       .replace(/[^a-z0-9 -]/g, '')
//       .replace(/\s+/g, '-')
//       .replace(/-+/g, '-');
//   };

//   const cleanHTML = (html) => html ? html.replace(/&nbsp;/g, ' ') : "";

//   useEffect(() => {
//     if (!slug) return;

//     async function fetchData() {
//       setLoading(true);
//       try {
//         const [catRes, subRes, cmsRes, newsRes] = await Promise.all([
//           getAllCapabilityCategories(),
//           getAllCapabilitySubCategories(),
//           getAllCapabilityCategoryCMS(),
//           getAllNews()
//         ]);

//         const categories = catRes?.data || [];
//         // Match category by slug
//         const currentCat = categories.find(c => createSlug(c.categoryName) === slug);

//         if (currentCat) {
//           setSelectedCategory(currentCat);
//           const currentId = Number(currentCat.id);

//           // 1. Filter Subcategories (Area of Focus)
//           const allSubs = subRes?.data || [];
//           let filteredSubs = allSubs.filter(sub => Number(sub.categoryId) === currentId);

//           // 2. CMS Content Logic
//           if (cmsRes?.success && cmsRes.data) {
//             const matchedCMS = cmsRes.data.find(cms => Number(cms.categoryId) === currentId);
//             if (matchedCMS) {
//               setCmsData(matchedCMS);
//               if (matchedCMS.subcategoryIds) {
//                 filteredSubs = allSubs.filter(sub => matchedCMS.subcategoryIds.includes(Number(sub.id)));
//               }
//             }
//           }
//           setAreaOfFocusList(filteredSubs);

//           // 3. Related Capabilities
//           setRelatedCapabilities(categories.filter(c => Number(c.id) !== currentId).slice(0, 6));
//         }

//         // 4. News Section
//         if (newsRes?.success || newsRes?.status) {
//           setNewsList(newsRes.data.slice(0, 3));
//         }

//       } catch (err) {
//         console.error("Error fetching detail data:", err);
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchData();
//   }, [slug]);

//   if (loading) return <div className="p-5 text-center"><div className="spinner-border text-warning"></div></div>;

//   if (!selectedCategory) return (
//     <div className="container py-5 text-center">
//       <h3>Category Not Found</h3>
//       <p>Target Slug: {slug}</p>
//       <Link href="/capability"><a>Back to List</a></Link>
//     </div>
//   );

//   const bannerUrl = selectedCategory.bannerImage?.startsWith("uploads")
//     ? `${IMG_URL}/${selectedCategory.bannerImage}` : selectedCategory.bannerImage;

//   return (
//     <>
//       <Head><title>{selectedCategory.categoryName} | Core Law</title></Head>

//       {/* HERO SECTION */}
//       <div 
//         className="d-flex align-items-center justify-content-center text-center text-white" 
//         style={{ height: '450px', backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${bannerUrl})`, backgroundSize: 'cover', backgroundPosition: 'center', marginTop: '-80px' }}
//       >
//         <div className="container pt-5 mt-5">
//           <div className="text-start mb-3">
//              <button onClick={() => router.back()} className="btn btn-link text-white text-decoration-none p-0 fw-bold">
//                 <i className="bi bi-arrow-left me-2"></i> BACK
//              </button>
//           </div>
//           <h1 className="display-3 fw-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>{selectedCategory.categoryName}</h1>
//           <Link href="/attorneys">
//             <a className="btn btn-outline-warning rounded-0 px-4 py-2 fw-bold text-white border-2">MEET THE TEAM</a>
//           </Link>
//         </div>
//       </div>

//       {/* AREA OF FOCUS */}
//       <div className="container py-5 text-center bg-light rounded mt-5 shadow-sm">
//         <h3 className="fw-bold mb-4" style={{ fontFamily: 'Georgia, serif' }}>Area of Focus</h3>
//         <div className="areas-grid">
//           {areaOfFocusList.length > 0 ? areaOfFocusList.map((sub) => (
//             <div key={sub.id} className="area-item">
//               <span className="bullet">•</span>
//               <Link href={`/capability/area-detail/${createSlug(sub.subcategoryName)}`}>
//                 <a className="area-link">{sub.subcategoryName}</a>
//               </Link>
//             </div>
//           )) : <p>No specific focus areas available.</p>}
//         </div>
//       </div>

//       {/* DESCRIPTION BOX */}
//       <div className="container py-5">
//         <div className="row justify-content-center">
//           <div className="col-lg-10">
//             <div className="p-4 bg-white border-top border-warning border-4 shadow-sm custom-cms-box">
//               {cmsData ? (
//                 <div dangerouslySetInnerHTML={{ __html: cleanHTML(cmsData.content) }} />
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
//                     {new Date(news.createdAt).toLocaleDateString()}
//                 </div>
//                 <Link href={`/news/${createSlug(news.title)}`}>
//                     <a className="text-decoration-none"><h4 className="text-warning mb-3">{news.title}</h4></a>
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
//         .areas-grid { display: grid; grid-template-columns: repeat(2, auto); gap: 12px 40px; justify-content: center; margin-top: 30px; }
//         .area-item { display: flex; align-items: center; }
//         .bullet { color: #de9f57; font-size: 1.5rem; margin-right: 10px; }
//         .area-link { color: #de9f57; text-decoration: underline; font-size: 1.1rem; }
//         .custom-cms-box { line-height: 1.8; color: #333; }
//         @media (max-width: 768px) { .areas-grid { grid-template-columns: 1fr; } }
//       `}</style>
//     </>
//   );
// }



import React, { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { 
  getAllCapabilityCategories, 
  getAllCapabilitySubCategories, 
  getAllCapabilityCategoryCMS, 
  getAllNews, 
  getAllEvents, // Added Events API
  IMG_URL 
} from "../../services/authService";

export default function CapabilityDetail() {
  const router = useRouter();
  const { slug } = router.query;

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [areaOfFocusList, setAreaOfFocusList] = useState([]);
  const [cmsData, setCmsData] = useState(null);
  const [relatedCapabilities, setRelatedCapabilities] = useState([]);
  const [newsList, setNewsList] = useState([]);
  const [eventsList, setEventsList] = useState([]); // State for Events
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Featured"); // Tab State

  const createSlug = (text) => {
    if (!text) return '';
    return text
      .toLowerCase()
      .trim()
      .replace(/&/g, 'and') 
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  };

  const cleanHTML = (html) => html ? html.replace(/&nbsp;/g, ' ') : "";

  useEffect(() => {
    if (!slug) return;

    async function fetchData() {
      setLoading(true);
      try {
        const [catRes, subRes, cmsRes, newsRes, eventRes] = await Promise.all([
          getAllCapabilityCategories(),
          getAllCapabilitySubCategories(),
          getAllCapabilityCategoryCMS(),
          getAllNews(),
          getAllEvents() // Fetching Events
        ]);

        const categories = catRes?.data || [];
        const currentCat = categories.find(c => createSlug(c.categoryName) === slug);

        if (currentCat) {
          setSelectedCategory(currentCat);
          const currentId = Number(currentCat.id);

          const allSubs = subRes?.data || [];
          let filteredSubs = allSubs.filter(sub => Number(sub.categoryId) === currentId);

          if (cmsRes?.success && cmsRes.data) {
            const matchedCMS = cmsRes.data.find(cms => Number(cms.categoryId) === currentId);
            if (matchedCMS) {
              setCmsData(matchedCMS);
              if (matchedCMS.subcategoryIds) {
                filteredSubs = allSubs.filter(sub => matchedCMS.subcategoryIds.includes(Number(sub.id)));
              }
            }
          }
          setAreaOfFocusList(filteredSubs);
          setRelatedCapabilities(categories.filter(c => Number(c.id) !== currentId).slice(0, 10));
        }

        if (newsRes?.success || newsRes?.status) {
          setNewsList(newsRes.data || []);
        }
        if (eventRes?.success) {
          setEventsList(eventRes.data || []);
        }

      } catch (err) {
        console.error("Error fetching detail data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [slug]);

  if (loading) return <div className="p-5 text-center"><div className="spinner-border text-warning"></div></div>;
  if (!selectedCategory) return null;

  const bannerUrl = selectedCategory.bannerImage?.startsWith("uploads")
    ? `${IMG_URL}/${selectedCategory.bannerImage}` : selectedCategory.bannerImage;

  // Logic to determine which list to show based on active tab
  const isEventTab = activeTab === "Past Events" || activeTab === "Upcoming Events";
  const displayList = isEventTab ? eventsList.slice(0, 4) : newsList.slice(0, 4);

  return (
    <>
      <Head>
        <title>{selectedCategory.categoryName} | Core Law</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />
      </Head>

      {/* --- HERO SECTION --- */}
      <div 
        className="d-flex align-items-center justify-content-center text-center text-white position-relative" 
        style={{ 
          height: '420px', 
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${bannerUrl})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center'
        }}
      >
        <div className="container">
          <h1 className="display-3 mb-5" style={{ fontFamily: 'serif', fontWeight: '500' }}>
            {selectedCategory.categoryName}
          </h1>
          
          <div className="d-flex justify-content-center gap-3">
             <button 
               onClick={() => router.back()} 
               className="btn rounded-0 px-4 py-2 fw-bold text-uppercase" 
               style={{ border: '1px solid #fff', color: '#fff', fontSize: '0.75rem', letterSpacing: '1px' }}
             >
               &lt; BACK
             </button>

             <Link href="/attorneys">
               <a className="btn rounded-0 px-4 py-2 fw-bold text-uppercase" style={{ border: '1px solid #fff', color: '#fff', fontSize: '0.75rem', letterSpacing: '1px' }}>
                 MEET THE TEAM &gt;
               </a>
             </Link>
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT SECTION --- */}
      <div className="container py-5">
        <div className="row justify-content-end">
          <div className="col-lg-9">
            <h2 className="display-6 mb-4" style={{ fontFamily: 'serif', fontWeight: '500' }}>Areas of Focus</h2>
            
            <div className="row row-cols-1 row-cols-md-2 g-3 mb-5">
              {areaOfFocusList.length > 0 ? areaOfFocusList.map((sub) => (
                <div key={sub.id} className="col d-flex align-items-baseline">
                  <span style={{ color: '#a67c33', marginRight: '10px', fontSize: '1.2rem' }}>•</span>
                  <Link href={`/capability/area-detail/${createSlug(sub.subcategoryName)}`}>
                    <a className="text-decoration-underline" style={{ color: '#a67c33', fontSize: '0.95rem', fontWeight: '500' }}>{sub.subcategoryName}</a>
                  </Link>
                </div>
              )) : <p className="text-muted">No specific focus areas available.</p>}
            </div>

            <div className="mb-5" style={{ fontSize: '1.05rem', lineHeight: '1.8', color: '#333' }}>
              {cmsData ? (
                <div dangerouslySetInnerHTML={{ __html: cleanHTML(cmsData.content) }} />
              ) : (
                <div dangerouslySetInnerHTML={{ __html: cleanHTML(selectedCategory.description) }} />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* --- DYNAMIC NEWS, INSIGHTS & EVENTS (DARK SECTION) --- */}
      <div className="py-5" style={{ backgroundColor: '#1a1a1a' }}>
        <div className="container py-4">
          <div className="row justify-content-end">
            <div className="col-lg-9">
              <h2 className="display-5 text-white mb-5" style={{ fontFamily: 'serif' }}>News, Insights & Events</h2>
              
              <div className="d-flex flex-wrap border-bottom border-secondary mb-5 pb-0 gap-4">
                 {["Featured", "News", "Insights", "Past Events", "Upcoming Events"].map((tab) => (
                   <span 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`fw-bold pb-2 cursor-pointer ${activeTab === tab ? "text-white border-bottom border-3" : "text-white-50"}`}
                    style={{ cursor: 'pointer', borderColor: activeTab === tab ? '#00a3e0' : 'transparent', fontSize: '0.9rem' }}
                   >
                     {tab}
                   </span>
                 ))}
              </div>

              <div className="row">
                {displayList.length > 0 ? displayList.map((item, idx) => (
                  <div key={idx} className="col-12 mb-5">
                    <div className="d-flex align-items-center mb-2">
                       <span className="text-uppercase small fw-bold text-white-50" style={{ letterSpacing: '1px', fontSize: '0.75rem' }}>
                         {new Date(item.createdAt || item.startDate).toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })}
                       </span>
                       <span className="mx-2 text-white-50 small fw-bold">|</span>
                       <span className="text-uppercase small fw-bold text-white-50">
                         {isEventTab ? "EVENT" : "PRESS RELEASE"}
                       </span>
                    </div>
                    
                    <div className="d-flex justify-content-between align-items-start">
                      <div className="col-lg-9 p-0">
                        <Link href={`/${isEventTab ? "events" : "news"}/${createSlug(item.title)}`}>
                          <a className="text-decoration-none">
                            <h3 className="mb-2" style={{ color: '#be9144', fontFamily: 'serif', fontWeight: '500', fontSize: '1.75rem' }}>{item.title}</h3>
                          </a>
                        </Link>
                      </div>
                      <div className="d-none d-md-flex align-items-center text-white-50 small mt-2">
                        <div style={{ width: '30px', height: '1px', backgroundColor: '#444', marginRight: '10px' }}></div>
                        <span>{isEventTab ? "View details" : "1 min read"}</span>
                      </div>
                    </div>
                  </div>
                )) : <p className="text-white-50">No items available in this category.</p>}
              </div>

              <div className="text-center mt-2">
                 <Link href={isEventTab ? "/events" : "/news"}>
                    <a className="text-decoration-none fw-bold" style={{ color: '#00a3e0', fontSize: '0.9rem' }}>View More +</a>
                 </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- RELATED CAPABILITIES SECTION --- */}
      <div className="container py-5">
        <div className="row justify-content-end">
          <div className="col-lg-9">
            <h2 className="display-5 mb-5" style={{ fontFamily: 'serif', color: '#c0c0c0', fontWeight: '300' }}>Related Capabilities</h2>
            
            <div className="row row-cols-1 row-cols-md-2 g-3">
              {relatedCapabilities.map((cap) => (
                <div key={cap.id} className="col d-flex align-items-baseline">
                  <span style={{ color: '#a67c33', marginRight: '10px' }}>•</span>
                  <Link href={`/capability/${createSlug(cap.categoryName)}`}>
                    <a className="text-decoration-underline" style={{ color: '#a67c33', fontSize: '0.95rem' }}>{cap.categoryName}</a>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Top Button */}
      <div className="container text-end pb-5 mt-4">
         <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="d-inline-flex align-items-center justify-content-center shadow-sm" 
          style={{ backgroundColor: '#be9144', width: '40px', height: '35px', cursor: 'pointer' }}
         >
            <i className="bi bi-chevron-up text-white fs-5"></i>
         </div>
      </div>
    </>
  );
}