import React from "react";
import { products, segments, availability } from "../mockData/servicesTableData";

const ServicesTable = () => {
  return (
    <div className="table-container">
      <table className="services-table">
        <thead>
          <tr>
            <th>Product / Service</th>
            {segments.map((segment, index) => (
              <th key={index}>{segment}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map((product, rowIndex) => (
            <tr key={rowIndex}>
              <td>{product}</td>
              {availability[rowIndex].map((symbol, colIndex) => (
                <td key={colIndex} className={symbolClass(symbol)}>
                  {symbol}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="serviceTabelSm">

        {products.map((product, productIdx) => (

            <div className="serviceTabelCards" key={productIdx}>
                <h1>{product}</h1>
                <ul>
                    {segments.map((segment, segmentIdx) => (
                        <li key={segmentIdx}>
                            <span className="symbol">
                                {availability[productIdx][segmentIdx]}
                            </span>
                            {segment}
                        </li>
                    ))}
                </ul>
            </div>

        ))}

        <div className="serviceTabelCards">
            <h1>Listed Securities</h1>
            <ul>
                <li>
                    <span>✅</span>
                    Individual/ Families
                </li>
                <li>
                    <span>✅</span>
                    Individual/ Families
                </li>
                <li>
                    <span>✅</span>
                    Individual/ Families
                </li>
            </ul>
        </div>
      </div>

      <p className="warningText">⚠️ Available to eligible/ professional clients only.</p>

    </div>
  );
};

// Helper for color classes
function symbolClass(symbol) {
  if (symbol === "✅") return "symbol check";
  if (symbol === "⚠️") return "symbol warning";
  if (symbol === "❌") return "symbol cross";
  return "";
}

export default ServicesTable;
