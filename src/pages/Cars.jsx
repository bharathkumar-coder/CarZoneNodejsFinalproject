import { useState } from "react";
import CarCard from "../components/CarCard";
import SearchBar from "../components/SearchBar";
import creta from "../assets/creta.jpg";
import i20 from "../assets/i20.jpg";
import thar from "../assets/thar.jpg";
import xuv700 from "../assets/xuv700.jpg";
import nexon from "../assets/nexon.jpg";
import baleno from "../assets/baleno.jpg";
import brezza from "../assets/brezza.jpg";
import seltos from "../assets/seltos.jpg";
import city from "../assets/city.jpg";
import innova from "../assets/innova.jpg";

function Cars() {
  const [cars, setCars] = useState([
  {
    id: 1,
    name: "Hyundai Creta",
    price: "₹12.50 Lakh",
    image: creta,
  },
  {
    id: 2,
    name: "Hyundai i20",
    price: "₹8.50 Lakh",
    image: i20,
  },
  {
    id: 3,
    name: "Mahindra Thar",
    price: "₹15.00 Lakh",
    image: thar,
  },
  {
    id: 4,
    name: "Mahindra XUV700",
    price: "₹14.50 Lakh",
    image: xuv700,
  },
  {
    id: 5,
    name: "Tata Nexon",
    price: "₹11.20 Lakh",
    image: nexon,
  },
  {
    id: 6,
    name: "Maruti Baleno",
    price: "₹7.80 Lakh",
    image: baleno,
  },
  {
    id: 7,
    name: "Maruti Brezza",
    price: "₹9.50 Lakh",
    image: brezza,
  },
  {
    id: 8,
    name: "Kia Seltos",
    price: "₹11.50 Lakh",
    image: seltos,
  },
  {
    id: 9,
    name: "Honda City",
    price: "₹12.00 Lakh",
    image: city,
  },
  {
    id: 10,
    name: "Toyota Innova Hycross",
    price: "₹19.00 Lakh",
    image: innova,
  },
  ]);

  const [search, setSearch] = useState("");

  const filteredCars = cars.filter((car) =>
    car.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const addCar = () => {
    const newCar = {
      id: Date.now(),
      name: "New Car",
      price: "₹10.00 Lakh",
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7"
    };

    setCars([...cars, newCar]);
  };

  const deleteLastCar = () => {
    setCars(cars.slice(0, -1));
  };

  return (
    <div className="page">
      <h1>Available Cars</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <button onClick={addCar}>
        Add Car
      </button>

      <button
        style={{ marginLeft: "10px" }}
        onClick={deleteLastCar}
      >
        Delete Car
      </button>

      <div className="car-grid">
        {filteredCars.map((car) => (
          <CarCard
            key={car.id}
            car={car}
          />
        ))}
      </div>
    </div>
  );
}

export default Cars;