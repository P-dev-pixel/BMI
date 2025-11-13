import { useState } from "react";

function Container() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState("");

  const Calculation = () => {
    if (!weight || !height || weight <= 0 || height <= 0) {
      alert("Please enter valid weight and height");
      return;
    }

    const hig = height / 100;
    const display = (weight / (hig * hig)).toFixed(2);
    let message = "";

    if (display < 18.5) {
      message = `Your BMI is ${display} — You are underweight.`;
    } else if (display >= 18.5 && display <= 24.9) {
      message = `Your BMI is ${display} — You are normal weight.`;
    } else if (display >= 25 && display <= 29.9) {
      message = `Your BMI is ${display} — You are overweight.`;
    } else {
      message = `Your BMI is ${display} — You are obese.`;
    }
    setResult(message);
  };

  return (
    <>
      <div id="input-field" style={{ textAlign: "center" }}>
        <div>
          <label>Height (cm): </label>
          <input
            className="input"
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="Enter your height in cm"
          />
        </div>

        <div>
          <label>Weight (kg): </label>
          <input
            className="input"
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Enter your weight"
          />
        </div>

        <button onClick={Calculation}>Calculate</button>

        {result && (
          <div
            id="result"
            style={{
              backgroundColor: "aqua",
              padding: "15px",
              width: "400px",
              height: "30px",
              borderRadius: "10px",
                marginTop: "20px",
            }}
          >
            <h3>{result}</h3>
          </div>
        )}
      </div>
    </>
  );
}

export default Container;
