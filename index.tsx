import React from 'react';
import ReactDOM from 'react-dom/client';
import L from './App';

const M = document.getElementById('root');
if (!M) {
  throw new Error("Could not find root element to mount to");
}

const N = ReactDOM.createRoot(M);
N.render(
  <React.StrictMode>
    <L />
  </React.StrictMode>
);