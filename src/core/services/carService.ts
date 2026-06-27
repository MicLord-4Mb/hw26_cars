import { Car, createCarID } from "../types";

export interface ICarService {
  getCars(): Promise<Car[]>;
}

export class LocalJsonCarService implements ICarService {
  async getCars(): Promise<Car[]> {
    const response = await fetch("/cars.json");
    if (!response.ok) {
      throw new Error(`Failed to load local JSON data: ${response.status} ${response.statusText}`);
    }
    return await response.json();
  }
}

interface CarApiItemDTO {
  id: number | string;
  make: string;
  name: string;
}

export class HttpApiCarService implements ICarService {
  constructor(
    private apiUrl: string = process.env.API_URL || "http://localhost:8003"
  ) { }

  async getCars(): Promise<Car[]> {
    const response = await fetch(this.apiUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch remote API data: ${response.status} ${response.statusText}`);
    }
    const result = await response.json();
    if (!result || !Array.isArray(result.data)) {
      throw new Error("Invalid API response format");
    }
    return result.data.map((item: CarApiItemDTO) => ({
      id: createCarID(item.id),
      vin: `VIN-${item.make.replace(/[^a-zA-Z0-9]/g, "").toUpperCase()}-${item.id}`,
      manufacturer: item.make,
      model: item.name,
      year: 2015 + (Number(item.id) % 10)
    }));
  }
}
