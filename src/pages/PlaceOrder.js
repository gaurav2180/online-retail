import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { placeOrder } from '../features/orders/orderAPI';
import { CountryDropdown, RegionDropdown } from 'react-country-region-selector';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

export default function PlaceOrder() {
  const userId = "123";
  const navigate = useNavigate();
  const location = useLocation();
  const cartTotal = location.state?.cartTotal || 0;
  const [form, setForm] = useState({
    flat: "", locality: "", pincode: "", city: "", state: "", country: "", phone: "",
  });
  const [success, setSuccess] = useState(false);
  const [cityList, setCityList] = useState([]);
  const [loadingPincode, setLoadingPincode] = useState(false);

  const handlePincodeBlur = async (e) => {
    const pincode = e.target.value;
    setForm(f => ({ ...f, pincode }));
    if (pincode.length === 6) {
      setLoadingPincode(true);
      try {
        const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
        const data = await res.json();
        if (
          data &&
          data[0]?.Status === "Success" &&
          data[0]?.PostOffice &&
          data[0]?.PostOffice.length
        ) {
          const po = data[0].PostOffice[0];
          setForm(f => ({
            ...f,
            city: po.District || "",
            state: po.State || "",
            country: "India",
          }));
          setCityList([...new Set(data[0].PostOffice.map(o => o.District || ""))]);
        }
      } catch {}
      setLoadingPincode(false);
    }
  };
  const handleCountry = val => setForm(f => ({ ...f, country: val, state: "", city: "" }));
  const handleState = val => setForm(f => ({ ...f, state: val, city: "" }));
  const handlePhone = phone => setForm(f => ({ ...f, phone }));
  const handleInput = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const address = `${form.flat}, ${form.locality}, ${form.city}, ${form.state}, ${form.country}, ${form.pincode}`;
  const handlePlaceOrder = async e => {
    e.preventDefault();
    await placeOrder({ address, phoneNumber: form.phone, totalAmount: cartTotal }, userId);
    setSuccess(true);
    setTimeout(() => navigate("/orders"), 1600);
  };

  // Consistent input/select styles
  const fieldStyle = "border border-gray-300 p-2 rounded w-full bg-white focus:outline-pink-400";

  return (
    <div className="max-w-lg mx-auto mt-14 mb-16 p-7 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold text-pink-700 text-center mb-7">Delivery Details</h2>
      <div className="mb-5 text-right text-xl text-gray-700 font-semibold">
        Order Total: <span className="text-pink-600 font-bold">₹{cartTotal.toFixed(2)}</span>
      </div>
      <form onSubmit={handlePlaceOrder} className="space-y-6">
        <div className="flex gap-4">
          <label className="flex-1">
            <span className="block mb-1 font-medium">
              Flat / House No. <span className="text-red-500">*</span>
            </span>
            <input name="flat" required value={form.flat} onChange={handleInput}
              className={fieldStyle} placeholder="Flat / House No." />
          </label>
          <label className="flex-1">
            <span className="block mb-1 font-medium">
              Locality / Area / Road <span className="text-red-500">*</span>
            </span>
            <input name="locality" required value={form.locality} onChange={handleInput}
              className={fieldStyle} placeholder="Locality / Area / Road" />
          </label>
        </div>
        <div className="flex gap-4">
          <label className="flex-1">
            <span className="block mb-1 font-medium">
              Pincode <span className="text-red-500">*</span>
            </span>
            <input
              name="pincode"
              required
              value={form.pincode}
              onChange={handleInput}
              onBlur={handlePincodeBlur}
              className={fieldStyle}
              placeholder="Pincode"
              maxLength={10}
            />
            {loadingPincode && <span className="text-xs text-blue-500">Auto-filling address…</span>}
          </label>
          <label className="flex-1">
            <span className="block mb-1 font-medium">
              Country <span className="text-red-500">*</span>
            </span>
            <CountryDropdown
              value={form.country}
              onChange={handleCountry}
              classes={fieldStyle}
              defaultOptionLabel="Select Country"
              disabled={false}
            />
          </label>
        </div>
        <div className="flex gap-4">
          <label className="flex-1">
            <span className="block mb-1 font-medium">
              State <span className="text-red-500">*</span>
            </span>
            <RegionDropdown
              country={form.country}
              value={form.state}
              onChange={handleState}
              classes={fieldStyle + (form.country ? "" : " opacity-60")}
              blankOptionLabel={form.country ? "Select State" : "Select country first"}
              disableWhenEmpty={true}
              disabled={!form.country}
            />
          </label>
          <label className="flex-1">
            <span className="block mb-1 font-medium">
              City <span className="text-red-500">*</span>
            </span>
            <input
              name="city"
              required
              value={form.city}
              onChange={handleInput}
              className={fieldStyle}
              placeholder="City"
              list="city-list"
              autoComplete="off"
              disabled={!form.state}
            />
            <datalist id="city-list">
              {cityList.map((city, i) =>
                <option key={i} value={city} />
              )}
            </datalist>
          </label>
        </div>
        <label className="block">
          <span className="block mb-1 font-medium">
            Phone Number <span className="text-red-500">*</span>
          </span>
          <PhoneInput
            country={"in"}
            value={form.phone}
            onChange={handlePhone}
            inputStyle={{
              width: "100%",
              borderRadius: "0.375rem",
              fontSize: "1rem",
              backgroundColor: "white",
              border: "1px solid #d1d5db", // Tailwind gray-300
              padding: "0.5rem 1.5rem 0.5rem 3.5rem",
            }}
            inputClass="border"
            enableSearch
            countryCodeEditable={true}
            containerClass="w-full"
            dropdownClass="top-12"
          />
        </label>
        <div className="flex mt-7">
          <button
            type="submit"
            className="ml-auto px-8 py-2 rounded bg-pink-600 hover:bg-pink-700 text-white text-lg font-bold shadow-sm"
          >
            Proceed to Payment
          </button>
        </div>
      </form>
      {success && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded shadow text-center">
            <div className="text-2xl mb-4 text-pink-600">Payment to be implemented 😊</div>
            <div className="text-green-700 font-bold">Order Placed!</div>
          </div>
        </div>
      )}
    </div>
  );
}