// // 'use client';
// // import React, { useEffect, useState } from 'react';
// // import Head from 'next/head';
// // import { useRouter } from 'next/router';
// // import * as authService from '../../services/authService';

// // function LocationDetail() {
// //   const router = useRouter();
// //   const { slug } = router.query;

// //   const [city, setCity] = useState(null);
// //   const [cms, setCms] = useState(null);
// //   const [loading, setLoading] = useState(true);

// //   // News Data matching screenshot style
// //   const staticNews = [
// //     {
// //       date: "November 05, 2025",
// //       type: "PRESS RELEASE",
// //       title: "Khalid A. Al-Thebity Honored with Prestigious Lifetime Achievement Award by Law Middle East",
// //       readTime: "3 min read"
// //     },
// //     {
// //       date: "October 01, 2025",
// //       type: "PRESS RELEASE",
// //       title: "Greenberg Traurig Launches 50th Office, Opening in Abu Dhabi",
// //       readTime: "3 min read"
// //     }
// //   ];

// //   useEffect(() => {
// //     if (!slug) return;

// //     const fetchData = async () => {
// //       try {
// //         const cityRes = await authService.getAllLocationCities();
// //         const cmsRes = await authService.getAllLocationCMS();

// //         const foundCity = cityRes?.data?.find(c => c.id === Number(slug));
// //         setCity(foundCity);

// //         const foundCMS = cmsRes?.data?.find(c => c.cityId === Number(slug));
// //         setCms(foundCMS);
// //       } catch (error) {
// //         console.error("Error fetching details:", error);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchData();
// //   }, [slug]);

// //   if (loading || !city) return <div className="text-center py-5">Loading...</div>;

// //   return (
// //     <>
// //       <Head>
// //         <title>{city.cityName} Office | Firm Name</title>
// //         <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />
// //       </Head>

// //       {/* HERO SECTION - Screenshot Design */}
// //       <div className="hero-section" style={{ backgroundImage: `url(${authService.IMG_URL}/${city.image})` }}>
// //         <div className="overlay"></div>
// //         <div className="container hero-content text-center text-white">
// //           <h1 className="hero-title">{city.cityName}<sup style={{ fontSize: '0.4em', top: '-1.5em' }}>r</sup></h1>
// //           <div className="hero-address-block">
// //             <p className="mb-1 fw-bold">Firm Name, P.A.</p>
// //             <p className="mb-1">{city.address}</p>
// //             <p className="mb-1">Phone: {city.phoneNo}</p>
// //             {city.faxNo && <p className="mb-0">Fax: {city.faxNo}</p>}
// //           </div>
// //           <div className="hero-actions mt-4">
// //             <button className="btn-gt-outline me-3">GET DIRECTIONS</button>
// //             <button className="btn-gt-outline">MEET THE TEAM &gt;</button>
// //           </div>
// //         </div>
// //       </div>

// //       {/* MAIN LAYOUT: SIDEBAR + CONTENT */}
// //       <div className="container py-5">
// //         <div className="row">
        
// //           <div className="col-lg-9 content-area">
// //             <div
// //               className="cms-rich-text"
// //               dangerouslySetInnerHTML={{
// //                 __html: cms?.content || '<p>No description available for this office location.</p>'
// //               }}
// //             />
// //           </div>
// //         </div>
// //       </div>

// //       {/* DARK NEWS SECTION - Bottom of screenshot */}
// //       <div className="dark-news-section">
// //         <div className="container">
// //           <h2 className="section-title-white mb-5">News, Insights & Events</h2>
// //           <div className="news-tabs mb-4">
// //             <span className="tab-item active">Featured</span>
// //             <span className="tab-item">News</span>
// //             <span className="tab-item">Past Events</span>
// //           </div>

// //           <div className="news-list">
// //             {staticNews.map((news, idx) => (
// //               <div key={idx} className="news-row py-4 border-top border-secondary">
// //                 <div className="row align-items-center">
// //                   <div className="col-md-9">
// //                     <p className="news-date-type mb-1">
// //                       {news.date} <span className="ms-3">{news.type}</span>
// //                     </p>
// //                     <h3 className="news-heading">{news.title}</h3>
// //                   </div>
// //                   <div className="col-md-3 text-md-end text-secondary small">
// //                     <hr className="d-inline-block w-25 me-2 border-secondary" /> {news.readTime}
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </div>

// //       <style jsx>{`
// //         .hero-section {
// //           height: 500px;
// //           background-size: cover;
// //           background-position: center;
// //           position: relative;
// //           display: flex;
// //           align-items: center;
// //           justify-content: center;
// //         }
// //         .overlay {
// //           position: absolute;
// //           inset: 0;
// //           background: rgba(0, 0, 0, 0.4);
// //         }
// //         .hero-content { position: relative; z-index: 2; }
// //         .hero-title { font-size: 4rem; font-family: "Georgia", serif; margin-bottom: 20px; }
// //         .hero-address-block { font-size: 1.1rem; line-height: 1.6; }
        
// //         .btn-gt-outline {
// //           background: transparent;
// //           border: 1px solid white;
// //           color: white;
// //           padding: 8px 25px;
// //           font-weight: bold;
// //           font-size: 0.9rem;
// //           transition: 0.3s;
// //         }
// //         .btn-gt-outline:hover { background: white; color: black; }

// //         .sidebar-link {
// //           padding: 15px 0;
// //           font-weight: bold;
// //           font-size: 0.8rem;
// //           color: #333;
// //           cursor: pointer;
// //         }
// //         .sidebar-link:first-child { color: #de9f57; }
// //         .sidebar-btn-black {
// //           width: 100%;
// //           background: black;
// //           color: white;
// //           border: none;
// //           padding: 12px;
// //           font-weight: bold;
// //           font-size: 0.8rem;
// //           text-align: left;
// //         }

// //         .cms-rich-text { font-size: 1.1rem; line-height: 1.8; color: #444; }

// //         .dark-news-section { background: #1a1a1a; padding: 80px 0; color: white; }
// //         .section-title-white { font-family: "Georgia", serif; font-size: 2.5rem; }
        
// //         .tab-item { margin-right: 30px; font-weight: bold; font-size: 0.9rem; cursor: pointer; color: #888; }
// //         .tab-item.active { color: #00bcd4; border-bottom: 2px solid #00bcd4; padding-bottom: 5px; }

// //         .news-date-type { font-size: 0.75rem; font-weight: bold; letter-spacing: 1px; }
// //         .news-heading { color: #de9f57; font-family: "Georgia", serif; font-size: 1.6rem; margin: 10px 0; }
// //       `}</style>
// //     </>
// //   );
// // }

// // export default LocationDetail;


// 'use client';
// import React, { useEffect, useState } from 'react';
// import Head from 'next/head';
// import Link from 'next/link'; // Link import ensure kiya
// import { useRouter } from 'next/router';
// import * as authService from '../../services/authService';

// function LocationDetail() {
//   const router = useRouter();
//   const { slug } = router.query;

//   const [city, setCity] = useState(null);
//   const [cms, setCms] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // News Data matching screenshot style
//   const staticNews = [
//     {
//       date: "November 05, 2025",
//       type: "PRESS RELEASE",
//       title: "Khalid A. Al-Thebity Honored with Prestigious Lifetime Achievement Award by Law Middle East",
//       readTime: "3 min read"
//     },
//     {
//       date: "October 01, 2025",
//       type: "PRESS RELEASE",
//       title: "Greenberg Traurig Launches 50th Office, Opening in Abu Dhabi",
//       readTime: "3 min read"
//     }
//   ];

//   useEffect(() => {
//     if (!slug) return;

//     const fetchData = async () => {
//       try {
//         const cityRes = await authService.getAllLocationCities();
//         const cmsRes = await authService.getAllLocationCMS();

//         const foundCity = cityRes?.data?.find(c => c.id === Number(slug));
//         setCity(foundCity);

//         const foundCMS = cmsRes?.data?.find(c => c.cityId === Number(slug));
//         setCms(foundCMS);
//       } catch (error) {
//         console.error("Error fetching details:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [slug]);

//   if (loading || !city) return <div className="text-center py-5">Loading...</div>;

//   return (
//     <>
//       <Head>
//         <title>{city.cityName} Office | Firm Name</title>
//         <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />
//       </Head>

//       {/* HERO SECTION - Screenshot Design */}
//       <div className="hero-section" style={{ backgroundImage: `url(${authService.IMG_URL}/${city.image})` }}>
//         <div className="overlay"></div>
//         <div className="container hero-content text-center text-white">
//           {/* Yahan se 'r' wala sup tag hata diya gaya hai */}
//           <h1 className="hero-title">{city.cityName}</h1> 
//           <div className="hero-address-block">
//             <p className="mb-1 fw-bold">Firm Name, P.A.</p>
//             <p className="mb-1">{city.address}</p>
//             <p className="mb-1">Phone: {city.phoneNo}</p>
//             {city.faxNo && <p className="mb-0">Fax: {city.faxNo}</p>}
//           </div>
//           <div className="hero-actions mt-4">
//             <button className="btn-gt-outline me-3">GET DIRECTIONS</button>
//             {/* Meet the team ko /attorneys link se connect kiya */}
//             <Link href="/attorneys">
//                 <button className="btn-gt-outline">MEET THE TEAM &gt;</button>
//             </Link>
//           </div>
//         </div>
//       </div>

//       {/* MAIN LAYOUT: SIDEBAR + CONTENT */}
//       <div className="container py-5">
//         <div className="row">
//           <div className="col-lg-9 content-area">
//             <div
//               className="cms-rich-text"
//               dangerouslySetInnerHTML={{
//                 __html: cms?.content || '<p>No description available for this office location.</p>'
//               }}
//             />
//           </div>
//         </div>
//       </div>

//       {/* DARK NEWS SECTION - Bottom of screenshot */}
//       <div className="dark-news-section">
//         <div className="container">
//           <h2 className="section-title-white mb-5">News, Insights & Events</h2>
//           <div className="news-tabs mb-4">
//             <span className="tab-item active">Featured</span>
//             <span className="tab-item">News</span>
//             <span className="tab-item">Past Events</span>
//           </div>

//           <div className="news-list">
//             {staticNews.map((news, idx) => (
//               <div key={idx} className="news-row py-4 border-top border-secondary">
//                 <div className="row align-items-center">
//                   <div className="col-md-9">
//                     <p className="news-date-type mb-1">
//                       {news.date} <span className="ms-3">{news.type}</span>
//                     </p>
//                     <h3 className="news-heading">{news.title}</h3>
//                   </div>
//                   <div className="col-md-3 text-md-end text-secondary small">
//                     <hr className="d-inline-block w-25 me-2 border-secondary" /> {news.readTime}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         .hero-section {
//           height: 500px;
//           background-size: cover;
//           background-position: center;
//           position: relative;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }
//         .overlay {
//           position: absolute;
//           inset: 0;
//           background: rgba(0, 0, 0, 0.4);
//         }
//         .hero-content { position: relative; z-index: 2; }
//         .hero-title { font-size: 4rem; font-family: "Georgia", serif; margin-bottom: 20px; }
//         .hero-address-block { font-size: 1.1rem; line-height: 1.6; }
        
//         .btn-gt-outline {
//           background: transparent;
//           border: 1px solid white;
//           color: white;
//           padding: 8px 25px;
//           font-weight: bold;
//           font-size: 0.9rem;
//           transition: 0.3s;
//           cursor: pointer;
//         }
//         .btn-gt-outline:hover { background: white; color: black; }

//         .cms-rich-text { font-size: 1.1rem; line-height: 1.8; color: #444; }

//         .dark-news-section { background: #1a1a1a; padding: 80px 0; color: white; }
//         .section-title-white { font-family: "Georgia", serif; font-size: 2.5rem; }
        
//         .tab-item { margin-right: 30px; font-weight: bold; font-size: 0.9rem; cursor: pointer; color: #888; }
//         .tab-item.active { color: #00bcd4; border-bottom: 2px solid #00bcd4; padding-bottom: 5px; }

//         .news-date-type { font-size: 0.75rem; font-weight: bold; letter-spacing: 1px; }
//         .news-heading { color: #de9f57; font-family: "Georgia", serif; font-size: 1.6rem; margin: 10px 0; }
//       `}</style>
//     </>
//   );
// }

// export default LocationDetail;

'use client';
import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import * as authService from '../../services/authService';

function LocationDetail() {
  const router = useRouter();
  const { slug } = router.query;

  const [city, setCity] = useState(null);
  const [cms, setCms] = useState(null);
  const [loading, setLoading] = useState(true);

  const staticNews = [
    {
      date: "November 05, 2025",
      type: "PRESS RELEASE",
      title: "Khalid A. Al-Thebity Honored with Prestigious Lifetime Achievement Award by Law Middle East",
      readTime: "3 min read"
    },
    {
      date: "October 01, 2025",
      type: "PRESS RELEASE",
      title: "Greenberg Traurig Launches 50th Office, Opening in Abu Dhabi",
      readTime: "3 min read"
    }
  ];

  useEffect(() => {
    if (!slug) return;

    const fetchData = async () => {
      try {
        const cityRes = await authService.getAllLocationCities();
        const cmsRes = await authService.getAllLocationCMS();

        // City name ko match karne ke liye slug banaya
        const foundCity = cityRes?.data?.find(c => {
            const currentCitySlug = c.cityName.toLowerCase().replace(/\s+/g, '-');
            return currentCitySlug === slug;
        });

        if (foundCity) {
          setCity(foundCity);
          const foundCMS = cmsRes?.data?.find(c => Number(c.cityId) === Number(foundCity.id));
          setCms(foundCMS);
        }
      } catch (error) {
        console.error("Error fetching details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug]);

  if (loading || !city) return <div className="text-center py-5">Loading...</div>;

  return (
    <>
      <Head>
        <title>{city.cityName} Office | Firm Name</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" />
      </Head>

      <div className="hero-section" style={{ backgroundImage: `url(${authService.IMG_URL}/${city.image})` }}>
        <div className="overlay"></div>
        <div className="container hero-content text-center text-white">
          <h1 className="hero-title">{city.cityName}</h1> 
          <div className="hero-address-block">
            <p className="mb-1 fw-bold">Firm Name, P.A.</p>
            <p className="mb-1">{city.address}</p>
            <p className="mb-1">Phone: {city.phoneNo}</p>
            {city.faxNo && <p className="mb-0">Fax: {city.faxNo}</p>}
          </div>
          <div className="hero-actions mt-4">
            <button className="btn-gt-outline me-3">GET DIRECTIONS</button>
            <Link href="/attorneys">
                <button className="btn-gt-outline">MEET THE TEAM &gt;</button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container py-5">
        <div className="row">
          <div className="col-lg-9 content-area">
            <div
              className="cms-rich-text"
              dangerouslySetInnerHTML={{
                __html: cms?.content || '<p>No description available for this office location.</p>'
              }}
            />
          </div>
        </div>
      </div>

      <div className="dark-news-section">
        <div className="container">
          <h2 className="section-title-white mb-5">News, Insights & Events</h2>
          <div className="news-tabs mb-4">
            <span className="tab-item active">Featured</span>
            <span className="tab-item">News</span>
            <span className="tab-item">Past Events</span>
          </div>

          <div className="news-list">
            {staticNews.map((news, idx) => (
              <div key={idx} className="news-row py-4 border-top border-secondary">
                <div className="row align-items-center">
                  <div className="col-md-9">
                    <p className="news-date-type mb-1">
                      {news.date} <span className="ms-3">{news.type}</span>
                    </p>
                    <h3 className="news-heading">{news.title}</h3>
                  </div>
                  <div className="col-md-3 text-md-end text-secondary small">
                    <hr className="d-inline-block w-25 me-2 border-secondary" /> {news.readTime}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-section { height: 500px; background-size: cover; background-position: center; position: relative; display: flex; align-items: center; justify-content: center; }
        .overlay { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.4); }
        .hero-content { position: relative; z-index: 2; }
        .hero-title { font-size: 4rem; font-family: "Georgia", serif; margin-bottom: 20px; }
        .hero-address-block { font-size: 1.1rem; line-height: 1.6; }
        .btn-gt-outline { background: transparent; border: 1px solid white; color: white; padding: 8px 25px; font-weight: bold; font-size: 0.9rem; transition: 0.3s; cursor: pointer; }
        .btn-gt-outline:hover { background: white; color: black; }
        .cms-rich-text { font-size: 1.1rem; line-height: 1.8; color: #444; }
        .dark-news-section { background: #1a1a1a; padding: 80px 0; color: white; }
        .section-title-white { font-family: "Georgia", serif; font-size: 2.5rem; }
        .tab-item { margin-right: 30px; font-weight: bold; font-size: 0.9rem; cursor: pointer; color: #888; }
        .tab-item.active { color: #00bcd4; border-bottom: 2px solid #00bcd4; padding-bottom: 5px; }
        .news-date-type { font-size: 0.75rem; font-weight: bold; letter-spacing: 1px; }
        .news-heading { color: #de9f57; font-family: "Georgia", serif; font-size: 1.6rem; margin: 10px 0; }
      `}</style>
    </>
  );
}

export default LocationDetail;