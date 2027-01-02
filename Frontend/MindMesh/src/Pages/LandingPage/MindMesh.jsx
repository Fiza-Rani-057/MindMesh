
import { useState } from "react";

import Navbar from "../../Components/Navbar";
import Hero from "../../Components/Hero";

function LandingPage() {
  const [isDark, setIsDark] = useState(true);

  // Toggle Theme
  const toggleTheme = () => {
    setIsDark((prevTheme) => !prevTheme);
  };

  return (
    <div className="min-h-screen">

      {/* Navbar */}
      <Navbar
        isDark={isDark}
        toggleTheme={toggleTheme}
      />

      {/* Hero Section */}
      <Hero isDark={isDark} />

    </div>
  );
}

export default LandingPage;
