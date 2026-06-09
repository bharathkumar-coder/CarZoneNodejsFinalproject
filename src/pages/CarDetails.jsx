import { useParams } from "react-router-dom";

function CarDetails() {
  const { id } = useParams();

  const cars = [
    { id: 1, name: "Hyundai Creta", price: "₹12.50 Lakh" },
    { id: 2, name: "Hyundai i20", price: "₹8.50 Lakh" },
    { id: 3, name: "Mahindra Thar", price: "₹15.00 Lakh" },
    { id: 4, name: "Mahindra XUV700", price: "₹14.50 Lakh" },
    { id: 5, name: "Tata Nexon", price: "₹11.20 Lakh" },
    { id: 6, name: "Maruti Baleno", price: "₹7.80 Lakh" },
    { id: 7, name: "Maruti Brezza", price: "₹9.50 Lakh" },
    { id: 8, name: "Kia Seltos", price: "₹11.50 Lakh" },
    { id: 9, name: "Honda City", price: "₹12.00 Lakh" },
    { id: 10, name: "Toyota Innova Hycross", price: "₹19.00 Lakh" }
  ];

  const selectedCar = cars.find(
    (car) => car.id === Number(id)
  );

  if (!selectedCar) {
    return (
      <div className="page">
        <h2>Car Not Found</h2>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>{selectedCar.name}</h1>

      <br />

      <h3>Price: {selectedCar.price}</h3>

      <br />

      <p>
        This vehicle comes with modern features,
        premium comfort, and excellent performance.
      </p>
    </div>
  );
}

export default CarDetails;