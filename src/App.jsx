import React, { useState } from "react";
import cities from "./cities.json";
import Layout from "./Layout";
import CityInput from "./CityInput";

function App() {
  const [typeCity, setTypeCity] = useState("");

  const findBestCity = (text) => {
    if (!text) return "";
    const found = cities.find((city) => city.startsWith(text));
    return found || "";
  };

  const suggestion = findBestCity(typeCity);

  const changeHandler = (event) => { setTypeCity(event.target.value);};

  const applySuggestion = () => {
    if (suggestion) {
      setTypeCity(suggestion);
    }
  };

  const handleKeys = (event) => {
    if ((event.key === "Tab" || event.key === "Enter") && suggestion) {
      event.preventDefault();
      setTypeCity(suggestion);
      applySuggestion();
    }
  };

  return (
    <Layout>
      <CityInput
        typeCity={typeCity}
        suggestion={suggestion}
        onChange={changeHandler}
        onKeyDown={handleKeys}
        onSearchClick={applySuggestion}
      />
    </Layout>
  );
}

export default App;
