// eslint-disable-next-line no-unused-vars
import React, { useRef } from "react";
import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import LandingScreen from "./components/LandingScreen/LandingScreen";
import ServicesSection from "./components/ServicesSection/ServicesSection";
import Industries from "./components/Industries/Industries";
import FaqSection from "./components/FaqSection/Faq";
import ClientsPrefer from "./components/ClientsPrefer/ClientsPrefer";
import AdSection from "./components/AdSection/AdSection";
import QuoteForm from "./components/QuoteForm/QuoteForm";
import Review from "./components/Review/Review";
import Footer from "./components/Footer/Footer";

const App = () => {
  // Create a ref for the quote form
  const quoteFormRef = useRef(null);

  // Function to scroll to the quote form section
  const scrollToQuoteForm = () => {
    quoteFormRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="app">
      <Navbar onScrollToQuoteForm={scrollToQuoteForm} />
      <LandingScreen onScrollToQuoteForm={scrollToQuoteForm} />
      <Home onScrollToQuoteForm={scrollToQuoteForm} />
      <ServicesSection onScrollToQuoteForm={scrollToQuoteForm} />
      <Industries />
      <ClientsPrefer />
      <FaqSection />
      <AdSection onScrollToQuoteForm={scrollToQuoteForm} />
      {/* Ref for QuoteForm */}
      <div ref={quoteFormRef}>
        <QuoteForm />
      </div>
      <Review />
      <Footer />
    </div>
  );
};

export default App;
