import {Car} from "../core/types";
import * as React from "react";

interface CarCardProps {
  car: Car;
}

const CarCard: React.FC<CarCardProps> = ({car}) => {
  return (
    <div>CarCard</div>
  )
}
export default CarCard
