import { Suspense } from "react";
import "./App.css";
import Bottles from "./components/Bottles/Bottles";

// const bottlesPromise = fetch("/public/bottles.json")
// .then((res) => res.json());

// const bottlesPromise2 = fetch("https://raw.githubusercontent.com/sm-sabbir64/bottles-data/refs/heads/main/Bottles.json")
// .then(res => res.json())

const bottlesPromise = fetch("../public/bottles.json").then((res) => res.json());

function App() {
  //   const bottles = [
  //   { id: 1, name: "Aquafina", capacity: "500ml", material: "Plastic", price: 30 },
  //   { id: 2, name: "Kinley", capacity: "1L", material: "Plastic", price: 40 },
  //   { id: 3, name: "Nestle Pure Life", capacity: "750ml", material: "Plastic", price: 35 },
  //   { id: 4, name: "Milton", capacity: "1L", material: "Steel", price: 550 },
  //   { id: 5, name: "Tupperware", capacity: "750ml", material: "Plastic", price: 450 }
  // ];

  return (
    <>
      <h1>Buy Awesome Water bottle</h1>
      <Suspense fallback={<h3>Bottles data loading....</h3>}>
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
    </>
  );
}

export default App;
