import { useState, useCallback } from 'react';
import { useNavigate } from "react-router-dom";

import FormCustomerDetail from './FormCustomerDetail';
import FormRepairDetail from './FormRepairDetail';
import FormCourtesyPhone from './FormCourtesyPhone';
import FormCost from './FormCost';
import FormButtons from './FormButtons';

function Home() {
  //----------------------------------------------------
  // Shared state between children
  const [sharedBond, setSharedBond] = useState(0);              // CourtesyPhone → Cost
  const [sharedWarranty, setSharedWarranty] = useState(false);  // RepairDetail → Cost
  const [sharedCustomerType, setSharedCustomerType] = useState(true); // CustomerDetail → Cost

  // Customer details object
  const [customerDetails, setCustomerDetails] = useState({
    title: "Mr",
    firstname: "",
    lastname: "",
  });

  // Courtesy items (phone/charger selections)
  const [courtesyItems, setCourtesyItems] = useState([]);

  // Repair details object
  const [repairDetails, setRepairDetails] = useState({});

  //----------------------------------------------------
  // Callbacks for children
  const updateSharedState = (value) => setSharedBond(value);
  const updateWarranty = (value) => setSharedWarranty(value);
  const updateCustomerType = (value) => setSharedCustomerType(value);

  // Stable callbacks for child components
  const handleCustomerDetails = useCallback((value) => {
    setCustomerDetails(value);
  }, []);

  const handleRepairDetails = useCallback((value) => {
    setRepairDetails(value);
  }, []);

  const handleCourtesyItems = useCallback((value) => {
    setCourtesyItems(value);
  }, []);

  //----------------------------------------------------
  // Navigation
  const navigate = useNavigate();

  const onSubmit = async (event) => {
    event.preventDefault();
    try {
      // Build attached data to send to Invoice
      const attachedData = {
        sharedBond,
        sharedCustomerType,
        sharedWarranty,
        customerDetails,
        courtesyItems,
        repairDetails,   // ✅ include repair details
      };

      // Navigate with state
      navigate("/invoice", { state: { attachedData } });
    } catch (e) {
      alert('ERROR!!!');
    }
  };

  //----------------------------------------------------
  // Component UI
  return (
    <div className="container-fluid">
      <form className="row" style={{ minHeight: '60vh' }} onSubmit={onSubmit}>
        
        {/* Customer Details */}
        <div
          className="col-12 col-lg-4 p-4 m-0"
          style={{ minHeight: '30vh', backgroundColor: '#FCF3CF' }}
        >
          <FormCustomerDetail
            passDataToParent={updateCustomerType}
            sendCustomerDetails={handleCustomerDetails}
          />
        </div>

        {/* Repair Details */}
        <div
          className="col-12 col-lg-4 p-4 m-0"
          style={{ minHeight: '30vh', backgroundColor: '#D5F5E3' }}
        >
          <FormRepairDetail
            passDataToParent={updateWarranty}
            sendRepairDetails={handleRepairDetails}
          />
        </div>

        {/* Courtesy Phone & Cost */}
        <div className="col-12 col-lg-4 p-0 m-0">
          <div
            className="p-4"
            style={{ minHeight: '30vh', backgroundColor: '#2874A6' }}
          >
            <FormCourtesyPhone
              passDataToParent={updateSharedState}
              sendCourtesyItems={handleCourtesyItems}
            />
          </div>
          <div
            className="p-4"
            style={{ minHeight: '20vh', backgroundColor: '#EDBB99' }}
          >
            <FormCost
              sharedPropBond={sharedBond}
              sharedPropWarranty={sharedWarranty}
              sharedPropCustomerType={sharedCustomerType}
            />
          </div>
        </div>

        {/* Button area */}
        <div
          className="p-4 text-center"
          style={{ minHeight: '10vh', backgroundColor: '#EDBB99' }}
        >
          <FormButtons />
        </div>
      </form>
    </div>
  );
}

export default Home;
