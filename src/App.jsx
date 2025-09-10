import { useState } from "react";
import dice from "./assets/icon-dice.svg";
import A_pattern from "./assets/pattern-divider-mobile.svg";
import B_pattern from "./assets/pattern-divider-desktop.svg";


function App() {
  const [Advice,SetAdvice] = useState('');
  const [Id,SetId] = useState(0)

  async function GetAdvice() {
    const res = await fetch(`https://api.adviceslip.com/advice?timestamp=${new Date().getTime()}`);
    const data = await res.json();
    SetAdvice(data.slip.advice);
    SetId(data.slip.id);
  }

  return (
    <>
      <main className="Card">
        <div className="intro">
          <p>ADVICE</p>
          <p className="id">#{Id}</p>
        </div>
        <p className="paragraph">
          "{Advice}"
        </p>
        <div className="icon">
          <img src={A_pattern} alt="pattern mobile" className="mobile" />
          <img src={B_pattern} alt="pattern desktop" className="desktop" />
        </div>
        <button type="button"
                onClick={GetAdvice}
                >
          <img src={dice} alt="dice" />
        </button>
      </main>
    </>
  )
}

export default App
