import { BrowserRouter } from "react-router";

import { loadFromLocalStorage } from './store/index';

import Router from "./Router"

<BrowserRouter basename={import.meta.env.BASE_URL}></BrowserRouter>

function App() {
  loadFromLocalStorage();
  return (
    <BrowserRouter>
      <Router />
    </BrowserRouter>
  )
}

export default App
