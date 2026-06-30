import { useState, useEffect } from "react";

export default function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("EUR");
  const [toCurrency, setToCurrency] = useState("USD");
  const [converted, setConverted] = useState(null);

  useEffect(() => {
    async function getCurrency() {

      if(fromCurrency === toCurrency) {
        setConverted(amount);
        return;
      }

      const res = await fetch(
        `https://api.frankfurter.dev/v2/rate/${fromCurrency}/${toCurrency}`
      );
      const data = await res.json(); // { rate: number, ... }

      console.log(data);

      const sum = Number(amount);
      const rate = Number(data.rate);
      setConverted(Number.isFinite(sum) && Number.isFinite(rate) ? sum * rate : null);
    }

    getCurrency();
  }, [amount, fromCurrency, toCurrency]);

  return (
    <div>
      <input
        type="text"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Enter amount"
      />

      <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="UYU">UYU</option>
      </select>

      <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="UYU">UYU</option>
      </select>

      <p>OUTPUT: {converted ?? ""}</p>
    </div>
  );
}


// import {useState, useEffect} from 'react';

// // `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`

// export default function App() {

//   const [amount,setAmount] = useState(1);
//   const [fromCurrency,setFromCurrency] = useState('EUR');
//   const [toCurrency,setToCurrency] = useState('USD');
//   const [converted,setConverted] = useState('');

//   useEffect(() => {
//     async function getCurrency() {
      // const res = await fetch(`
      //   https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}
      // `);

      // const res = await fetch(`https://api.frankfurter.app/latest?from=USD&to=EUR`, {
      //   method: 'GET',
      //   headers: {
      //       'Content-Type': 'application/json'
      //   }
      // });

      // const url = 'https://api.frankfurter.app/latest?from=USD&to=EUR';

      // fetch(url)
      //   .then(response => response.json())
      //   .then(data => {
      //     const rate = data.rates.EUR;
      //     console.log(rate);
      //   });

      // const data = await res.json();
      // setConverted(data);

      // const url = `https://api.frankfurter.dev/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`;
      // const res = await fetch(`https://cors.isomorphic-git.org/${url}`);
      // const data = await res.json();
      // setConverted(data);

      // console.log(converted);

  //     const response = await fetch('https://www.amdoren.com/currency-api/', {
  //         method: 'GET',
  //         headers: {
  //             'Content-Type': 'application/json'
  //         }
  //     });

  //     const data = await response.json();
  //     console.log(data);
  //   };
  //   getCurrency();
  // }, []);
//   useEffect(() => {
//   async function getCurrency() {
//     const res = await fetch(`http://localhost:3001/convert?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`);
//     const data = await res.json();
//     setConverted(data); // not setConverted();
//     console.log(data);
//   }
//   getCurrency();
// }, [amount, fromCurrency, toCurrency]);

//   return (
//     <div>
//       <input type="text" 
//              value={amount} 
//              onChange={(e) => setAmount(e.target.value)}
//              placeholder='Enter amount'
//       />
//       <select>
//         <option value="USD">USD</option>
//         <option value="EUR">EUR</option>
//         <option value="CAD">CAD</option>
//         <option value="INR">INR</option>
//       </select>
//       <select>
//         <option value="USD">USD</option>
//         <option value="EUR">EUR</option>
//         <option value="CAD">CAD</option>
//         <option value="INR">INR</option>
//       </select>
//       <p>OUTPUT: {converted?.rates?.[toCurrency]}</p>
//     </div>
//   );
// }
