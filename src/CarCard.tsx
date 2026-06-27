import { Car } from "./cars";
import * as React from "react";
import "./car_card.css";

interface CarCardProps {
  car: Car;
}

const CarCard: React.FC<CarCardProps> = ({ car }) => {
  return (
    <div className="car_card">
      <div className="car_card_header">
        <h3>
          {car.manufacturer}
          <span className="car_card_model">{car.model}</span>
        </h3>
      </div>
      <div className="car_card_body">
        <p><strong>Year of manufacture:</strong> {car.yearOfManufacture}</p>
        <p><strong>Serial number:</strong> <span className="car_card_vin">{car.serialNumber}</span></p>
      </div>
    </div>
  );
};

export default CarCard;
