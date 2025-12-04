import "./App.css";
import FormPage from "./component/FormPage";
import { Page } from "@shopify/polaris";
function App() {
  return (
    <div className="App">
      <Page>
        <FormPage />
      </Page>
    </div>
  );
}

export default App;
