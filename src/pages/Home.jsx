import { useReducer } from "react";
import { wishlistReducer, initialState } from "../reducer/wishlistReducer";
import heroCar from "../assets/hero-car.jpg";

function Home() {
  const [state, dispatch] = useReducer(
    wishlistReducer,
    initialState
  );

  return (
    <>
      <section
        className="hero"
        style={{
          backgroundImage: `url(${heroCar})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="hero-content">
          <h1>Drive Your Dream Car</h1>

          <p>
            Explore premium cars from India's
            leading automobile brands.
          </p>

          <button
            className="btn"
            onClick={() =>
              dispatch({ type: "add" })
            }
          >
            Wishlist ❤️ {state.count}
          </button>
        </div>
      </section>

      <section className="page">
        <h2>Why Choose CarZone?</h2>

        <br />

        <p>✅ Best Prices</p>
        <p>✅ Easy Finance Options</p>
        <p>✅ Trusted Dealers</p>
        <p>✅ Nationwide Service Support</p>
      </section>
    </>
  );
}

export default Home;