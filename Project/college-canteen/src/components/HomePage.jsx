

const HomePage = () => {
  const handleNavigateToLogin = () => {
    window.location.href = "/login";
  };

  return (
    <div className="homepage-container">
      <h1 className="homepage-title">Welcome to the Canteen</h1>
      <p className="homepage-description">
        This application simplifies canteen operations, allowing you to View food items, place orders.
      </p>
      <footer className="homepage-footer">
        © 2025 Canteen Management System. All Rights Reserved.
      </footer>
    </div>
  );
};

export default HomePage;
