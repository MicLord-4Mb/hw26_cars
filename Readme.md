== Homework ==

Create a React application with TypeScript that displays 
a list of cars.

=== Requirements ===

Define a Car type containing:
 - serial number;
 - manufacturer;
 - model;
 - year of manufacture.

Create a typed array containing several cars. 
Create a functional CarCard component that:
 - receives a car object through props;
 - displays all information about the car;
 - uses typed props.

In the App component, display all cars:
 - use the map() method;
 - create a CarCard component for each car;
 - provide each component with a stable, unique key.

Organize the application into separate files:

src/
 App.tsx
 CarCard.tsx
 cars.ts

=== Additional Task ===

Create a class-based version of the car card called CarCardClass.

The class component must:
 - extend Component;
 - receive typed props;
 - access the car through this.props;
 - return JSX from the render() method.

Add CarCardClass to the App component and make sure it 
displays the car data correctly.