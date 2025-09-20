import { useState, useCallback, useEffect } from 'react';

// Main App component
function App() {
  // State variables for password length, number, and character settings
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [isEditable, setIsEditable] = useState(false);

  // Function to generate the password
  const passwordGenerator = useCallback(() => {
    let pass = '';
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

    if (numberAllowed) str += '0123456789';
    if (charAllowed) str += '!@#$%^&*()_+{}[]~`';

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }
    setPassword(pass);
    setIsCopied(false); // Reset copy status when new password is generated
  }, [length, numberAllowed, charAllowed]);

  // useEffect to generate a new password when dependencies change
  useEffect(() => {
    if (!isEditable) {
        passwordGenerator();
    }
  }, [length, numberAllowed, charAllowed, passwordGenerator, isEditable]);

  // Function to copy the password to the clipboard
  const copyPasswordToClipboard = useCallback(() => {
    // Select the text in the input field
    const passwordInput = document.getElementById('passwordInput');
    passwordInput.select();
    
    // Copy the text to the clipboard
    document.execCommand('copy');
    setIsCopied(true);
  }, []);

  // UI for the password generator
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900 text-white">
      <div className="w-full max-w-md mx-auto shadow-lg rounded-xl px-6 py-8 my-8 bg-gray-800 border border-gray-700">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-400">
          VIP Password Generator
        </h1>

        <div className="flex shadow-md rounded-lg overflow-hidden mb-6">
          <input
            type="text"
            value={password}
            className="flex-grow outline-none py-3 px-4 bg-gray-700 text-lg text-blue-200 placeholder-gray-400"
            placeholder="Password"
            readOnly={!isEditable}
            id="passwordInput"
            onChange={(e) => {
              setPassword(e.target.value);
              if (e.target.value.length > 0) {
                  setIsEditable(true);
              }
            }}
          />
          <button
            onClick={copyPasswordToClipboard}
            className={`outline-none font-semibold px-6 py-3 shrink-0 transition-all duration-300 ${
              isCopied ? 'bg-green-600' : 'bg-blue-600'
            }`}
          >
            {isCopied ? 'Copied!' : 'Copy'}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-sm gap-4">
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={6}
              max={20}
              value={length}
              className="cursor-pointer"
              onChange={(e) => setLength(parseInt(e.target.value))}
            />
            <label className="text-blue-300">Length: {length}</label>
          </div>
          
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => setNumberAllowed((prev) => !prev)}
              className="form-checkbox h-4 w-4 text-blue-600 transition duration-150 ease-in-out"
            />
            <label htmlFor="numberInput" className="text-blue-300">Numbers</label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="charInput"
              onChange={() => setCharAllowed((prev) => !prev)}
              className="form-checkbox h-4 w-4 text-blue-600 transition duration-150 ease-in-out"
            />
            <label htmlFor="charInput" className="text-blue-300">Characters</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
