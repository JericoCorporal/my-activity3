import { useEffect } from 'react';

const HomePage = () => {
  useEffect(() => {
    console.log("Analytics: Home Page Mounted");
  }, []);

  return (
    <section className="fade-in">
      <h1>Home Page</h1>
    
        
     
    </section>
  );
};

export default HomePage;
