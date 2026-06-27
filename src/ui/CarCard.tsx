import { Car } from "../core/types";
import * as React from "react";
import "./car-card.css"

interface CarCardProps {
  car: Car;
}

const CarCard: React.FC<CarCardProps> = ({ car }) => {
  return (
    <div className="car-card">
      <div className="car-card__header">
        <h3>{car.manufacturer}
          <span className="car-card__model">{car.model}</span>
        </h3>
      </div>
      <div className="car-card__body">
        <p><strong>Year:</strong> {car.year}</p>
        <p><strong>VIN:</strong> <span className="car-card__vin">{car.vin}</span></p>
      </div>
      {car.id !== undefined && (
        <div className="car-card__footer">
          <span className="car-card__id">ID: {String(car.id)}</span>
        </div>
      )}
    </div>
  )
}
export default CarCard
