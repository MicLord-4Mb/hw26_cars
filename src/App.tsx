import { useState } from "react";
import { Car, cars as initialCars } from "./cars";
import CarCard from "./CarCard";
import CarCardClass from "./CarCardClass";
import "./app.css";

const App = () => {
  const [carsList] = useState<Car[]>(initialCars);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Cars Showcase</h1>
      </header>

      <section className="app-section">
        <h3>Functional Components (CarCard)</h3>
        <div className="app-content">
          {carsList.map((car) => (
            <CarCard key={`func-${car.serialNumber}`} car={car} />
          ))}
        </div>
      </section>

      <section className="app-section">
        <h3>Class Components (CarCardClass)</h3>
        <div className="app-content">
          {carsList.map((car) => (
            <CarCardClass key={`class-${car.serialNumber}`} car={car} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default App;
