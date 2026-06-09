import { Link, Outlet } from "react-router-dom";

function Services() {
  return (
    <div className="page">
      <h1>Our Services</h1>

      <br />

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <Link to="insurance">
          Insurance
        </Link>

        <Link to="finance">
          Finance
        </Link>

        <Link to="maintenance">
          Maintenance
        </Link>
      </div>

      <Outlet />
    </div>
  );
}

export default Services;