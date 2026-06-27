import CarCard from "./ui/CarCard";
import {useState} from "react";
import {carsData} from "./core/mock_data";
import {Car} from "./core/types";
import "./app.css"

const App = () => {
  const [cars] = useState<Car[]>(carsData)

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Cars showcase</h1>
      </header>
      <main className="app-content">
        {cars.map((car) => (
          <CarCard key={String(car.id)} car={car} />
        ))}
      </main>
    </div>
  )
}
export default App
