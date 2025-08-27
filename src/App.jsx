import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (characterAllowed) str += '!~@#$%^&*()_+{}:"?<>';
    for (let i = 0; i < length; i++) {
      let element = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(element);
    }
    setPassword(pass);
  }, [length, numberAllowed, characterAllowed, setPassword]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, characterAllowed, passwordGenerator]);

  const handleCopy = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
    setPassword;
  }, [password]);

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="w-full max-w-md mx-auto shadow-md bg-gray-700 p-6 my-8 rounded-3xl">
        <h1 className="text-white text-center text-4xl font-bold py-3 ">
          Password Generator
        </h1>
        <div className="flex shadow overflow-hidden mb-4 rounded-lg">
          <input
            type="text"
            placeholder="Password"
            className=" bg-white outline-none rounded-bl rounded-tl p-2 w-full"
            value={password}
            readOnly
            onChange={() => setPassword(password)}
            ref={passwordRef}
          />
          <button
            onClick={handleCopy}
            className="bg-blue-600 p-1 rounded-br rounded-tr text-white shrink-0 cursor-pointer"
          >
            Copy
          </button>
        </div>
        <div className="text-sm flex gap-x-2">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={8}
              max={30}
              value={length}
              className="cursor-pointer"
              onChange={(e) => setLength(e.target.value)}
            />
            <label htmlFor="numberInput">Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            {" "}
            <input
              type="checkbox"
              value={numberAllowed}
              onClick={() => setNumberAllowed(!numberAllowed)}
            />
            <label htmlFor="numberInput">Number</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              value={characterAllowed}
              onClick={() => setCharacterAllowed(!characterAllowed)}
            />
            <label htmlFor="characterInput">Characters</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
