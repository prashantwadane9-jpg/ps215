import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './Redux/store';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
<BrowserRouter>
<Provider store={store}>
<App/>
</Provider>
</BrowserRouter>
  </React.StrictMode>
);
                      //---------Without JSX DOM-----------//
//crete first element
// const element= React.createElement(
//   'div',{className:'my-container'},
//   React.createElement('h1',null,'Hello,All!'),
//     React.createElement('p',null,'Welcome to ITVEDANT.'),
//       React.createElement('p',null,'Bye Bye')
// );
// const root=ReactDOM.createRoot(document.getElementById('root'));
// root.render(element);


// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
