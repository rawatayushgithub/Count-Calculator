import { useSelector } from "react-redux";
import "./App.css";
import Container from "./components/Container";
import Controls from "./components/Controls";
import DisplayValue from "./components/DisplatValue";
import Heading from "./components/Heading";
import Privacy from "./components/Privacy";

function App() {
  const privacy = useSelector((store) => store.privacy);
  return (
    <Container>
      <Heading />
      {privacy ? <Privacy /> : <DisplayValue />}
      <Controls />
    </Container>
  );
}

export default App;


