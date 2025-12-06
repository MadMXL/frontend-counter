import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    axios.get('http://localhost:5000/count').then(res => setCount(res.data.count));
  }, []);

  const handleClick = () => {
    axios.post('http://localhost:5000/count').then(res => setCount(res.data.count));
  };

  return (
    <div>
      <h1>Counter {count}</h1>
      <button onClick={handleClick}>Click Me!</button>
    </div>
  );
}

export default App;