import React, { useState, useEffect } from "react";

function FormRepairDetail({ passDataToParent, sendRepairDetails }) {
  const [purchaseDate, setPurchaseDate] = useState("");
  const [repairDate, setRepairDate] = useState("");
  const [warrantyEnabled, setWarrantyEnabled] = useState(false);
  const [warrantyChecked, setWarrantyChecked] = useState(false);
  const [imei, setImei] = useState("");
  const [make, setMake] = useState("");
  const [modelNumber, setModelNumber] = useState("");
  const [faultCategory, setFaultCategory] = useState("");
  const [description, setDescription] = useState("");

  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split("T")[0];

  const getRepairMin = () => {
    if (!purchaseDate) return tomorrowStr;
    const purchase = new Date(purchaseDate);
    const nextDay = new Date(purchase);
    nextDay.setDate(purchase.getDate() + 1);
    return nextDay.toISOString().split("T")[0];
  };

  useEffect(() => {
    if (!purchaseDate) {
      setWarrantyEnabled(false);
      setWarrantyChecked(false);
      passDataToParent(false);
      return;
    }
    const purchase = new Date(purchaseDate);
    const cutoff = new Date();
    cutoff.setMonth(cutoff.getMonth() - 24);
    const isValid = purchase >= cutoff && purchase <= new Date();
    setWarrantyEnabled(isValid);
    if (!isValid) {
      setWarrantyChecked(false);
      passDataToParent(false);
    }
  }, [purchaseDate, passDataToParent]);

  const updateWarranty = (checked) => {
    setWarrantyChecked(checked);
    passDataToParent(checked);
  };

  // Whenever any repair detail changes, send up to parent
  useEffect(() => {
    sendRepairDetails({
      purchaseDate,
      repairDate,
      imei,
      make,
      modelNumber,
      faultCategory,
      description,
    });
  }, [purchaseDate, repairDate, imei, make, modelNumber, faultCategory, description, sendRepairDetails]);

  return (
    <>
      <h2>Repair Details</h2>
      {/* Purchase Date */}
      <div className="row mt-1">
        <label className="col-12 col-md-12 col-lg-4">Purchase Date *</label>
        <input
          className="col-12 col-md-12 col-lg-7"
          type="date"
          required
          max={today}
          value={purchaseDate}
          onChange={(e) => setPurchaseDate(e.target.value)}
        />
      </div>
      {/* Repair Date */}
      <div className="row mt-1">
        <label className="col-12 col-md-12 col-lg-4">Repair Date *</label>
        <input
          className="col-12 col-md-12 col-lg-7"
          type="date"
          required
          min={getRepairMin()}
          value={repairDate}
          onChange={(e) => setRepairDate(e.target.value)}
        />
      </div>
      {/* Warranty */}
      <div className="row">
        <fieldset className="border border-primary col-12 col-lg-11 ms-1 me-4 mb-3">
          <legend className="col-11 float-none w-auto">Under Warranty</legend>
          <div>
            <label className="col-12 col-md-12 col-lg-4">Warranty</label>
            <input
              type="checkbox"
              disabled={!warrantyEnabled}
              checked={warrantyChecked}
              onChange={(e) => updateWarranty(e.target.checked)}
            />
          </div>
        </fieldset>
      </div>
      {/* IMEI */}
      <div className="row mt-1">
        <label className="col-12 col-md-12 col-lg-4">IMEI Number *</label>
        <input
          className="col-12 col-md-12 col-lg-7"
          type="text"
          required
          pattern="^\d{15}$"
          maxLength="15"
          value={imei}
          onChange={(e) => setImei(e.target.value)}
        />
      </div>
      {/* Make */}
      <div className="row mt-2">
        <label className="col-12 col-md-12 col-lg-4">Make *</label>
        <select
          className="col-12 col-md-12 col-lg-7"
          required
          value={make}
          onChange={(e) => setMake(e.target.value)}
        >
          <option value="">Select</option>
          <option value="Apple">Apple</option>
          <option value="LG">LG</option>
          <option value="Motorola">Motorola</option>
          <option value="Nokia">Nokia</option>
          <option value="Samsung">Samsung</option>
          <option value="Sony">Sony</option>
          <option value="Other">Other</option>
        </select>
      </div>
      {/* Model Number */}
      <div className="row mt-1">
        <label className="col-12 col-md-12 col-lg-4">Model Number</label>
        <input
          className="col-12 col-md-12 col-lg-7"
          type="text"
          value={modelNumber}
          onChange={(e) => setModelNumber(e.target.value)}
        />
      </div>
      {/* Fault Category */}
      <div className="row mt-2">
        <label className="col-12 col-md-12 col-lg-4">Fault Category *</label>
        <select
          className="col-12 col-md-12 col-lg-7"
          required
          value={faultCategory}
          onChange={(e) => setFaultCategory(e.target.value)}
        >
          <option value="">Select</option>
          <option value="Battery">Battery</option>
          <option value="Charging">Charging</option>
          <option value="Screen">Screen</option>
          <option value="SD-Storage">SD-Storage</option>
          <option value="Software">Software</option>
          <option value="Other">Other</option>
        </select>
      </div>
      {/* Description */}
      <div className="row mt-1">
        <label className="col-12 col-md-12 col-lg-4">Description *</label>
        <textarea
          className="col-12 col-md-12 col-lg-7"
          style={{ height: "150px", resize: "vertical" }}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
      </div>
    </>
  );
}

export default FormRepairDetail;
