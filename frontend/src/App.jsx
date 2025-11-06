import { useEffect, useState } from 'react';

function App () {
  const [msg, setMsg] = useState('');
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/`)
    .then(res => res.json())
    .then(data => setMsg(data.message))
    .catch(err => setMessage("Error connecting to backend"));
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>MERN Deployment Demo</h1>
      <p>{msg}</p>
      </div>
  );
}

export default App;

