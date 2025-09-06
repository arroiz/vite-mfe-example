import { lazy } from "react";

const Mfe1 = lazy(() => import("mfe1/App"));
const Mfe2 = lazy(() => import("mfe2/App"));

function App() {
  return (
    <>
      <h1>hostss</h1>
      <Mfe1 />
      <Mfe2 />
    </>
  );
}

export default App;
