import { useState, useEffect } from "react";
import CarCard from "./ui/CarCard";
import { Car } from "./core/types";
import { LocalJsonCarService, HttpApiCarService, ICarService } from "./core/services/carService";
import "./app.css";

// --- CONFIGURATION ---
// Set to "local" to load from cars.json or "remote" to fetch from carapi.app
const DATA_SOURCE = (process.env.DATA_SOURCE as "local" | "remote") || "local";

const App = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const service: ICarService =
          DATA_SOURCE === "local" ? new LocalJsonCarService() : new HttpApiCarService();
        const data = await service.getCars();
        setCars(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load data");
      } finally {
        setIsLoading(false);
      }
    };

fetchData();
  }, []);

return (
  <div className="app-container">
    <header className="app-header">
      <h1>Cars Showcase</h1>
      <p className="app-subtitle">
        Data Source: <strong>{DATA_SOURCE === "local" ? "Local JSON (cars.json)" : "Remote API (carapi.app)"}</strong>
      </p>
    </header>

    {isLoading && <div className="loading-spinner">Loading cars...</div>}
    {error && <div className="error-message">Error: {error}</div>}

    {!isLoading && !error && (
      <main className="app-content">
        {cars.map((car) => (
          <CarCard key={car.id ? String(car.id) : car.vin} car={car} />
        ))}
      </main>
    )}
  </div>
);
};

export default App;
