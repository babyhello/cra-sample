import React, { use, useEffect, useState } from 'react';

import axios from 'axios';

import logo from './Asset/logo.svg';
import './Asset/App.css';
import Input from './Component/Input';
import './Asset/all.scss';
function App() {

const [name, setName] = useState('');

const onchagnehandler = (e) => {
  setName(e.target.value);
}

  useEffect(() => {
    (async() => {
     const path = process.env.REACT_APP_PATH;
     const result = await axios.get(path);
     console.log(result);
    })();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit11 <code>src/App.js</code> and save to reload.d 
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <button type="button" className="btn btn-primary">Primary</button>
        {name}
        <Input id="name" text="Name" value={name} onChange={(e) => setName(e.target.value)} />
      </header>
    </div>
  );
}

export default App;
