import React, { useEffect } from 'react';
import './HomePage.css';

const HomePage = () => {
  useEffect(() => {
    console.log("Analytics: Home Page Mounted");
  }, []);

  const features = [
 
    {
      title: "Side Effects",
      description: "Using useEffect to synchronize the browser tab title with your current totals.",
      code: "document.title",
      color: "#10b981"
    },
    {
      title: "Client-Side Routing",
      description: "Smooth page transitions using React Router without reloading the browser.",
      code: "<Outlet />",
      color: "#f59e0b"
    }
  ];

  return (
    <div className="home-container">
      <header className="welcome-header">
        <h1>Dashboard Overview</h1>
        <p>A minimalist tool for precise price calculations and billing.</p>
      </header>

      <div className="feature-grid">
        {features.map((feature, index) => (
          <article 
            key={index} 
            className="feature-card" 
            style={{ '--accent-color': feature.color }}
          >
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <code>{feature.code}</code>
          </article>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
