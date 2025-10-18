import React from 'react';
import axios from 'axios';

function App() {
  const [message, setMessage] = React.useState('');

  React.useEffect(() => {
    axios.get('/api/hello')
      .then(res => setMessage(res.data.message))
      .catch(err => console.error(err));
  }, []);

  return <div><h1>{message || 'Cargando...'}</h1></div>;
}

export default App;

