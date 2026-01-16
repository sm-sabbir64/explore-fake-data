import "./App.css";

function App() {

  const waterBottles = [
  { id: 1, name: "Aquafina", capacity: "500ml", material: "Plastic", price: 30 },
  { id: 2, name: "Kinley", capacity: "1L", material: "Plastic", price: 40 },
  { id: 3, name: "Nestle Pure Life", capacity: "750ml", material: "Plastic", price: 35 },
  { id: 4, name: "Milton", capacity: "1L", material: "Steel", price: 550 },
  { id: 5, name: "Tupperware", capacity: "750ml", material: "Plastic", price: 450 }
];

  return (
    <>
      <h1>Buy Awesome Water bottle</h1>
      <waterBottles></waterBottles>
    </>
  );
}

export default App;
