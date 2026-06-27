import {Car, generateRandomCarID} from "./types";

export const carsData = (): Car[] => {
  return [
    {
      id: generateRandomCarID(),
      vin: '1HGCR2F8XHA000001',
      manufacturer: 'Honda',
      model: 'Accord',
      year: 2017
    },
    {
      id: generateRandomCarID(),
      vin: '5YJ3E1EAXJF000002',
      manufacturer: 'Tesla',
      model: 'Model 3',
      year: 2021
    },
    {
      id: generateRandomCarID(),
      vin: 'WBA3A5C5XFK000003',
      manufacturer: 'BMW',
      model: '3 Series',
      year: 2019
    },
    {
      id: generateRandomCarID(),
      vin: 'JM1KE1DYXG0000004',
      manufacturer: 'Mazda',
      model: 'CX-5',
      year: 2020
    }
  ]
}