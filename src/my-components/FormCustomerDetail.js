import { useState, useEffect } from 'react';

function FormCustomerDetail({ passDataToParent, sendCustomerDetails }) {
  // Customer type state
  const [type, setType] = useState({ customer: true, business: false });

  const updateCustomerType = (event) => {
    if (event.target.value === "customer") {
      passDataToParent(true);
      setType({ customer: true, business: false });
    } else {
      passDataToParent(false);
      setType({ customer: false, business: true });
    }
  };

  // Customer details state
  const [customerDetails, setCustomerDetails] = useState({
    title: "Mr",
    firstname: "",
    lastname: "",
    street: "",
    suburb: "",
    city: "",
    postcode: "",
    phone: "",
    email: ""
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCustomerDetails((prev) => ({ ...prev, [name]: value }));
  };

  // Synchronize with parent only when details change
  useEffect(() => {
    sendCustomerDetails(customerDetails);
  }, [customerDetails, sendCustomerDetails]);

  return (
    <>
      <h2>Customer Details</h2>

      {/* Customer type */}
      <div className="row">
        <fieldset className="border border-primary col-12 col-lg-11 ms-2 me-4">
          <legend className="col-11 float-none w-auto">Customer type *</legend>
          <div>
            <label className="col-12 col-md-12 col-lg-4">Customer</label>
            <input
              type="radio"
              name="customer-type"
              value="customer"
              checked={type.customer}
              onChange={updateCustomerType}
            />
          </div>
          <div>
            <label className="col-12 col-md-12 col-lg-4">Business</label>
            <input
              type="radio"
              name="customer-type"
              value="business"
              checked={type.business}
              onChange={updateCustomerType}
            />
          </div>
        </fieldset>
      </div>

      {/* Title */}
      <div className="row mt-2">
        <label className="col-12 col-md-12 col-lg-4">Title *</label>
        <select
          className="col-12 col-md-12 col-lg-7"
          name="title"
          value={customerDetails.title}
          onChange={handleChange}
          required
        >
          <option value="Mr">Mr</option>
          <option value="Mrs">Mrs</option>
          <option value="Ms">Ms</option>
          <option value="Miss">Miss</option>
          <option value="Dr">Dr</option>
        </select>
      </div>

      {/* First Name */}
      <div className="row mt-1">
        <label className="col-12 col-md-12 col-lg-4">First Name *</label>
        <input
          className="col-12 col-md-12 col-lg-7"
          type="text"
          name="firstname"
          value={customerDetails.firstname}
          onChange={handleChange}
          required
          pattern="^[A-Za-z\s\-]+$"
          title="First name can only contain letters, spaces, and hyphens."
        />
      </div>

      {/* Last Name */}
      <div className="row mt-1">
        <label className="col-12 col-md-12 col-lg-4">Last Name *</label>
        <input
          className="col-12 col-md-12 col-lg-7"
          type="text"
          name="lastname"
          value={customerDetails.lastname}
          onChange={handleChange}
          required
          pattern="^[A-Za-z\s\-]+$"
          title="Last name can only contain letters, spaces, and hyphens."
        />
      </div>

      {/* Street */}
      <div className="row mt-1">
        <label className="col-12 col-md-12 col-lg-4">Street *</label>
        <input
          className="col-12 col-md-12 col-lg-7"
          type="text"
          name="street"
          value={customerDetails.street}
          onChange={handleChange}
          required
        />
      </div>

      {/* Suburb */}
      <div className="row mt-1">
        <label className="col-12 col-md-12 col-lg-4">Suburb</label>
        <input
          className="col-12 col-md-12 col-lg-7"
          type="text"
          name="suburb"
          value={customerDetails.suburb}
          onChange={handleChange}
        />
      </div>

      {/* City */}
      <div className="row mt-1">
        <label className="col-12 col-md-12 col-lg-4">City *</label>
        <input
          className="col-12 col-md-12 col-lg-7"
          type="text"
          name="city"
          value={customerDetails.city}
          onChange={handleChange}
          required
        />
      </div>

      {/* Post Code */}
      <div className="row mt-1">
        <label className="col-12 col-md-12 col-lg-4">Post Code *</label>
        <input
          className="col-12 col-md-12 col-lg-7"
          type="text"
          name="postcode"
          value={customerDetails.postcode}
          onChange={handleChange}
          required
          pattern="^\d{4}$"   // ✅ fixed: single backslash
          title="Post code must be exactly 4 digits."
          maxLength="4"
        />
      </div>

      {/* Phone Number */}
      <div className="row mt-1">
        <label className="col-12 col-md-12 col-lg-4">Phone Number *</label>
        <input
          className="col-12 col-md-12 col-lg-7"
          type="text"
          name="phone"
          value={customerDetails.phone}
          onChange={handleChange}
          required
          pattern="^[0-9\s()+-]+$"
          title="Phone number can only contain numbers, spaces, parentheses (), hyphens -, and plus +."
        />
      </div>

      {/* Email */}
      <div className="row mt-1">
        <label className="col-12 col-md-12 col-lg-4">Email *</label>
        <input
          className="col-12 col-md-12 col-lg-7"
          type="email"
          name="email"
          value={customerDetails.email}
          onChange={handleChange}
          required
          pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
          title="Please enter a valid email address."
        />
      </div>
    </>
  );
}

export default FormCustomerDetail;
