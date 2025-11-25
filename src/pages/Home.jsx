// import React from 'react';
// import HeroSection from '../components/HeroSection/HeroSection';
// import ProductsSection from '../components/ProductsSection/ProductsSection';
// import BlogSection from '../components/BlogSection/BlogSection';
// import TestimonialsSection from '../components/TestimonialsSection/TestimonialsSection';
// import AboutSection from '../components/AboutSection/AboutSection';
// import Header from '../components/Header/Header';

// const Home = () => {
//   return (
//     <div className="home-page">
//      <Header
//       <HeroSection />
//       <ProductsSection />
//       <BlogSection />
//       <TestimonialsSection />
//       <AboutSection />
//     </div>
//   );
// };

// export default Home;


import React from 'react';
import HeroSection from '../components/HeroSection/HeroSection';
import ProductsSection from '../components/ProductsSection/ProductsSection';
import BlogSection from '../components/BlogSection/BlogSection';
import TestimonialsSection from '../components/TestimonialsSection/TestimonialsSection';
import AboutSection from '../components/AboutSection/AboutSection';
import Header from '../components/Header';

const Home = () => {
  return (
    <div className="home-page">
      <Header />
      <HeroSection />
      <ProductsSection />
      <BlogSection />
      <TestimonialsSection />
      <AboutSection />
    </div>
  );
};

export default Home;
