import CarCard from "./ui/CarCard";

const App = () => {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Cars showcase</h1>
      </header>
      <main className="app-content">
        <CarCard />
      </main>
    </div>
  )
}
export default App
