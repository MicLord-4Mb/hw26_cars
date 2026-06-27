export interface HasId<T = CarID> {
  id: T;
}

export type CarID = (number | string) & {readonly __brand: unique symbol};

export function createCarID(id:number | string): CarID {
  return id as CarID;
}

export interface Car extends HasId<CarID> {
  vin: string;
  manufacturer: string;
  model: string;
  year: number;
}

export function generateRandomCarID():CarID {
  const randomString = Math.random().toString(36).substring(2,9);
  return createCarID(randomString);
}
