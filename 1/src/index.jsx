import ReactDOM from 'react-dom/client';
import React from 'react';

import Card from './Card.jsx';

// BEGIN (write your solution here)
const renderApp = () => {
  const rootContainer = document.getElementById("container");
  if (!rootContainer) {
    console.error("Root container element not found!");
    return;
  }
  
  const appRoot = ReactDOM.createRoot(rootContainer);
  appRoot.render(<Card />);
};

renderApp();
// END
