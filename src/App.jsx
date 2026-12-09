import { BrowserRouter } from "react-router";

import { loadFromLocalStorage } from './store/index';

import Router from "./Router"

function App() {
  loadFromLocalStorage();
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Router />
    </BrowserRouter>
  )
}

export default App