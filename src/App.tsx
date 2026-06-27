import { useState, useEffect } from "react";
import CarCard from "./ui/CarCard";
import { Car } from "./core/types";
import { LocalJsonCarService, HttpApiCarService, ICarService } from "./core/services/carService";
import { logger, withLoggingProxy } from "./core/utils/logger";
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
      logger.info("Start loading data...");
      setIsLoading(true);
      setError(null);
      try {
        const baseService: ICarService =
          DATA_SOURCE === "local" ? new LocalJsonCarService() : new HttpApiCarService();

        // Use Proxy for logging
        const service = withLoggingProxy(baseService, "CarService");

        const data = await service.getCars();
        setCars(data);
        logger.info("Data loaded successfully");
      } catch (err: unknown) {
        logger.error("Error loading cars:", err);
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
