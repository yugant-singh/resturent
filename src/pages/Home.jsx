import Button from "../components/Button";

const Home = () => {
  return (
    <div className="home-page">
     
     <div className="home-content">
       <h1>Welcome to Tasty Bites Restaurant</h1>
      <p>Experience the finest flavors from around the world</p>
      <Button/>
     </div>

      
      <div className="features">
        
        <div className="feature-card">
          <h2>🍽️</h2>
          <h3> Quality Food</h3>
          <p>Fresh ingredients daily</p>
        </div>
        <div className="feature-card">
          <h2>⚡</h2>
          <h3> Fast Delivery</h3>
          <p>30 minutes or free</p>
        </div>
        <div className="feature-card">
          <h2>💰</h2>
          <h3> Best Prices</h3>
          <p>Affordable meals</p>
        </div>
      </div>
    </div>
  );
};

export default Home;