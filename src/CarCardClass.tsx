import { Component } from "react";
import { Car } from "./cars";
import "./car_card.css";

interface CarCardClassProps {
  car: Car;
}

class CarCardClass extends Component<CarCardClassProps> {
  render() {
    const { car } = this.props;
    return (
      <div className="car_card car_card_class">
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
        <div className="car_card_footer">
          <span className="car_card_class_badge">Class Component</span>
        </div>
      </div>
    );
  }
}

export default CarCardClass;
