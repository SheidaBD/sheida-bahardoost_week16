import React from "react";
import styles from "./CityInput.module.css";

function CityInput({ typeCity, suggestion, onChange, onKeyDown }) {
  const remainingText =
    typeCity && suggestion.startsWith(typeCity) ? suggestion.slice(typeCity.length) : "";

  return (
    <div className={styles.box}>
      <div className={styles.ghostLayer} aria-hidden="true">
        <span className={styles.typedPart}>{typeCity}</span>
        <span className={styles.hintPart}>{remainingText}</span>
      </div>

      <input
        type="text"
        className={styles.input}
        value={typeCity}
        onChange={onChange}
        onKeyDown={onKeyDown}
        placeholder="Search Your City..."
      />
    </div>
  );
}

export default CityInput;