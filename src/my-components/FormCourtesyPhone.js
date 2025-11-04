import { useState, useEffect } from 'react';

const courtesyList = [
  { id: 0, type: 'none', name: 'none', bond: 0 },
  { id: 1, type: 'phone', name: 'iphone', bond: 275 },
  { id: 2, type: 'phone', name: 'samsung galaxy', bond: 100 },
  { id: 3, type: 'phone', name: 'nokia', bond: 100 },
  { id: 4, type: 'charger', name: 'iphone charger', bond: 30 },
  { id: 5, type: 'charger', name: 'samsung charger', bond: 30 },
  { id: 6, type: 'charger', name: 'nokia charger', bond: 30 },
];

function FormCourtesyPhone({ passDataToParent, sendCourtesyItems }) {
  const [phoneBorrow, setPhoneBorrow] = useState(0);
  const [chargerBorrow, setChargerBorrow] = useState(0);

  // Whenever selections change, send the selected items up
  useEffect(() => {
    const items = [];
    if (phoneBorrow !== 0) {
      const phoneItem = courtesyList.find(item => item.id === phoneBorrow);
      if (phoneItem) items.push(phoneItem);
    }
    if (chargerBorrow !== 0) {
      const chargerItem = courtesyList.find(item => item.id === chargerBorrow);
      if (chargerItem) items.push(chargerItem);
    }
    if (sendCourtesyItems) {
      sendCourtesyItems(items);
    }
  }, [phoneBorrow, chargerBorrow, sendCourtesyItems]);

  return (
    <>
      <h2>Courtesy Phone</h2>

      <h4>Choose a phone:</h4>
      <div className="row mt-2 ms-3">
        <label className="col-12 col-md-12 col-lg-4">Item Type</label>
        <select
          className="col-12 col-md-12 col-lg-7"
          id="phoneList"
          defaultValue="none"
          onChange={(e) => {
            const phoneId = e.target.value === 'none' ? 0 : Number(e.target.value);
            setPhoneBorrow(phoneId);
            const phoneBond = courtesyList.find(item => item.id === phoneId)?.bond || 0;
            const chargerBond = courtesyList.find(item => item.id === chargerBorrow)?.bond || 0;
            passDataToParent(phoneBond + chargerBond);
          }}
        >
          <option value="none">None</option>
          <option value="1">iPhone</option>
          <option value="2">Samsung Galaxy</option>
          <option value="3">Nokia</option>
        </select>
      </div>

      <h4>Choose a charger:</h4>
      <div className="row mt-2 ms-3">
        <label className="col-12 col-md-12 col-lg-4">Item Type</label>
        <select
          className="col-12 col-md-12 col-lg-7"
          id="chargerList"
          defaultValue="none"
          onChange={(e) => {
            const chargerId = e.target.value === 'none' ? 0 : Number(e.target.value);
            setChargerBorrow(chargerId);
            const phoneBond = courtesyList.find(item => item.id === phoneBorrow)?.bond || 0;
            const chargerBond = courtesyList.find(item => item.id === chargerId)?.bond || 0;
            passDataToParent(phoneBond + chargerBond);
          }}
        >
          <option value="none">None</option>
          <option value="4">iPhone Charger</option>
          <option value="5">Samsung Charger</option>
          <option value="6">Nokia Charger</option>
        </select>
      </div>

      <div className="row mt-2 ms-3 me-3 bg-white">
        <table className="table table-bordered" id="borrowItems">
          <thead>
            <tr>
              <td>Item</td>
              <td>Cost</td>
            </tr>
          </thead>
          <tbody>
            {phoneBorrow !== 0 && (
              <tr>
                <td>{courtesyList.find(item => item.id === phoneBorrow)?.name}</td>
                <td>{courtesyList.find(item => item.id === phoneBorrow)?.bond}</td>
              </tr>
            )}
            {chargerBorrow !== 0 && (
              <tr>
                <td>{courtesyList.find(item => item.id === chargerBorrow)?.name}</td>
                <td>{courtesyList.find(item => item.id === chargerBorrow)?.bond}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default FormCourtesyPhone;
