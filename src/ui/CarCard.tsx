import {Car} from "../core/types";
import * as React from "react";
import "./car_card.css"

interface CarCardProps {
  car: Car;
}

const CarCard: React.FC<CarCardProps> = ({car}) => {
  return (
    <div className="car_card">
      <div className="car_car_header">
        <h3>{car.manufacturer}
        <span className="car_card_model">{car.model}</span>
        </h3>
      </div>
      <div className="car_card_body">
        <p><strong>Year:</strong> {car.year}</p>
        <p><strong>VIN:</strong> <span className="car-card_vin">{car.vin}</span></p>
      </div>
      <div className="car_card_footer">
        <span className="car_card_id">ID: {String(car.id)}</span>
      </div>
    </div>
  )
}
export default CarCard
