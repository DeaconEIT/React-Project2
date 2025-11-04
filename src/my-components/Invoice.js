import React from "react";
import { useLocation } from "react-router-dom";

function Invoice() {
  const location = useLocation();
  const receivedData = location?.state?.attachedData;

  if (!receivedData) {
    return <h2>ERROR! No data is passed on.</h2>;
  }

  const {
    sharedBond,
    sharedCustomerType,
    sharedWarranty,
    customerDetails,
    courtesyItems,
    repairDetails
  } = receivedData;

  return (
    <div style={{ minHeight: "60vh" }}>
      {/* Header */}
      <div className="bg-secondary p-3 row text-white">
        <h1 className="col-6">Repair Booking</h1>
        <p className="col-6 text-end">
          Amount Due: <br />
          <span style={{ fontSize: "23px" }}>
            ${((sharedBond + (sharedWarranty ? 0 : 85)) * 1.15).toFixed(2)}
          </span>
        </p>
      </div>

      {/* Customer Details */}
      <div className="p-3 row">
        <div className="col-6">
          <h4>Customer Details:</h4>
          <p>Customer type: {sharedCustomerType ? "Customer" : "Business"}</p>
          <p>Title: {customerDetails?.title || "N/A"}</p>
          <p>First name: {customerDetails?.firstname || "N/A"}</p>
          <p>Last name: {customerDetails?.lastname || "N/A"}</p>
          <p>Street: {customerDetails?.street || "N/A"}</p>
          <p>Suburb: {customerDetails?.suburb || "N/A"}</p>
          <p>City: {customerDetails?.city || "N/A"}</p>
          <p>Post Code: {customerDetails?.postcode || "N/A"}</p>
          <p>Phone: {customerDetails?.phone || "N/A"}</p>
          <p>Email: {customerDetails?.email || "N/A"}</p>
        </div>
        <div className="col-6">
          <h4>Repair Job:</h4>
          <p>Job number: 3001</p>
          <p>Invoice Date: {new Date().toLocaleDateString()}</p>
        </div>
      </div>

      {/* Repair Details */}
      <hr />
      <div className="p-3">
        <h4>Repair Details:</h4>
        <p>Purchase Date: {repairDetails?.purchaseDate || "N/A"}</p>
        <p>Repair Date: {repairDetails?.repairDate || "N/A"}</p>
        <p>IMEI: {repairDetails?.imei || "N/A"}</p>
        <p>Make: {repairDetails?.make || "N/A"}</p>
        <p>Model Number: {repairDetails?.modelNumber || "N/A"}</p>
        <p>Fault Category: {repairDetails?.faultCategory || "N/A"}</p>
        <p>Description: {repairDetails?.description || "N/A"}</p>
        <p>Warranty: {sharedWarranty ? "Valid" : "Expired"}</p>
      </div>

      {/* Courtesy Loan Device Details */}
      <div className="p-3">
        <h4>Courtesy Loan Device Details:</h4>
        <div className="mt-2 ms-3 me-3 bg-white">
          <table className="table table-bordered" style={{ width: "60%" }}>
            <thead>
              <tr>
                <td>Item</td>
                <td>Cost</td>
              </tr>
            </thead>
            <tbody>
              {courtesyItems && courtesyItems.length > 0 ? (
                courtesyItems.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.name}</td>
                    <td>${item.bond}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="2">No courtesy items borrowed</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Totals */}
      <div className="p-3 row">
        <div className="col-6"></div>
        <div className="col-6">
          <h4>TOTALS:</h4>
          <p>Bond: ${sharedBond.toFixed(2)}</p>
          <p>Service Fee: ${sharedWarranty ? "0.00" : "85.00"}</p>
          <p>
            Subtotal: ${(sharedBond + (sharedWarranty ? 0 : 85)).toFixed(2)}
          </p>
          <p>
            GST: {(((sharedBond + (sharedWarranty ? 0 : 85)) * 0.15).toFixed(2))}
          </p>
          <p>
            Total (+GST):{" "}
            {(((sharedBond + (sharedWarranty ? 0 : 85)) * 1.15).toFixed(2))}
          </p>
        </div>
      </div>

      {/* Footer */}
      <hr />
      <div className="p-3 row">
        <div className="col-6">
          <p className="fs-5">
            <strong>PHONE FIX SERVICES</strong>
          </p>
          <p>
            Address: 501 Gloucester Street <br />
            Taradale, Napier 4112
          </p>
        </div>
        <div className="col-6">
          <p className="fs-5">
            <strong>Contact Us:</strong>
          </p>
          <p>Phone: 06 974 8000</p>
        </div>
      </div>
    </div>
  );
}

export default Invoice;
