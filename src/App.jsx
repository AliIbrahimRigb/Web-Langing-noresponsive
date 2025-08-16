import { useEffect, useRef } from "react";
import "./App.css";

import Waves from "./Compents/Waves";
import Header from "./Compents/Header";
import Center from "./Compents/Center";
import Info from "./Compents/Info";
import Features from "./Compents/Features";
import Actions from "./Compents/Actoin";
function App() {
  return (
    <section className="flex flex-col justify-center">
      <Header/>
      <Waves/>
      <Center/>
      <Info/>
      <Features></Features>
      <Actions/>
    </section>
  );
}

export default App;
