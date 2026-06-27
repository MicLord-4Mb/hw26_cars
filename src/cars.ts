export interface Car {
  serialNumber: string;
  manufacturer: string;
  model: string;
  yearOfManufacture: number;
}

export const cars: Car[] = [
  {
    serialNumber: "1HGCR2F8XHA000001",
    manufacturer: "Honda",
    model: "Accord",
    yearOfManufacture: 2017,
  },
  {
    serialNumber: "5YJ3E1EAXJF000002",
    manufacturer: "Tesla",
    model: "Model 3",
    yearOfManufacture: 2021,
  },
  {
    serialNumber: "WBA3A5C5XFK000003",
    manufacturer: "BMW",
    model: "3 Series",
    yearOfManufacture: 2019,
  },
  {
    serialNumber: "JM1KE1DYXG0000004",
    manufacturer: "Mazda",
    model: "CX-5",
    yearOfManufacture: 2020,
  },
];
