// AdvanceTypeForm.jsx
import React, { useEffect, useState,useRef } from 'react';
import '../style/AdvanceTypeForm.css';
import { FaSave} from "react-icons/fa";
import { MdOutlineCancel } from "react-icons/md";
import { IoNotificationsSharp } from "react-icons/io5";
function AdvanceTypeForm({ toggleForm }) {

   
 const codeInputRef = useRef(null);
 useEffect(() => {
        // to focus the control to code inpout box in react
        // 
         codeInputRef.current?.focus();
        }, []);

   const [form, setForm] = useState({
    code: "",
    name: "",
    shortName: "",
    recoveryHead: "",
    description: "",
    activeDate: new Date().toISOString().split('T')[0], // sets today's date
  });
    // const [isOpenForm, setIsOpenForm] = useState(true);
    const [touched, setTouched] = useState({});
    const [errors, setErrors] = useState({});
    const [notOpen, setNotOpen] = useState(false);
    

    const validate = (form) => {
    const newErrors = {};

    if (!form.code) {
      newErrors.code = "Code is required.";
    } else if (/\s/.test(form.code)) {
      newErrors.code = "Code must not contain spaces.";
    } else if (/[a-z]/.test(form.code)) {
      newErrors.code = "Lowercase letters are not allowed.";
    }

    if (!form.name) newErrors.name = "Name is required.";
    if (!form.shortName) newErrors.shortName = "Short Name is required.";
    if (!form.recoveryHead) newErrors.recoveryHead = "Recovery Head is required.";
    if (!form.description) newErrors.description = "Description is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedForm = { ...form, [name]: value };

  setForm(updatedForm);
   setTouched((prev) => ({ ...prev, [name]: true }));
  validate(updatedForm); // ✅ Pass the latest values
  };

//   const handleBlur = (e) => {
//     const { name } = e.target;
//     setTouched((prev) => ({ ...prev, [name]: true }));
//     validate();
//   };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Form submitted successfully!");
      // Handle submit
    }
    toggleForm();
  };

  const handleClear = () => {
    setForm({
      code: "",
      name: "",
      shortName: "",
      recoveryHead: "",
      description: "",
    });
    setTouched({});
    setErrors({});
  };

  return (
<div className="modal">

  <div className="modal-content">
    <div className="modal-header">
    <div className="h3">Advance Type</div>
    <div className="header-icons">
       <div className="notifications" onMouseEnter={() => setNotOpen(!notOpen)} onMouseLeave={() => setNotOpen(!notOpen)}>
                <IoNotificationsSharp size={24} style={{cursor:'pointer'}}/>
                <div className="err-msgs">0</div>
                {notOpen && (
      <div className="notifications-dropdown">
        <p>No new notifications</p>
      </div>
              )}
            </div>
        <div onClick={toggleForm} className="close">x</div>
    </div>
    </div>
    <div className="main-model-content">
        <div className="full-content">
      {/* Code */}
      <div className="form-row">
        <label name="code"><span className="required">C</span>ode</label>
        <div className="input code">
          <input
            id='code'
            type="text"
            name="code"
             ref={codeInputRef}
            value={form.code}
            onChange={handleChange}
            autoComplete="off"
          />
        </div>
        </div>
        <div className="main-error">
         {touched.code && errors.code && (
            <div className="error">{errors.code}</div>
          )}
          </div>
      </div>

      {/* Name */}
      <div className="full-content">
      <div className="form-row">
        <label><span className="required">N</span>ame</label>
        <div className="input name">
          <input
          id='name'
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            
          />
          </div>
          </div>
          <div className="main-error">
          {touched.name && errors.name && (
            <div className="error">{errors.name}</div>
          )}
        </div>
      </div>

      {/* Short Name */}
      <div className="full-content">
      <div className="form-row">
        <label><span className="required">S</span>hort Name</label>
        <div className="input shortName">
          <input
          id='shortName'
            type="text"
            name="shortName"
            value={form.shortName}
            onChange={handleChange}
            
          />
            </div>
            </div>
            <div className="main-error">
          {touched.shortName && errors.shortName && (
            <div className="error">{errors.shortName}</div>
          )}
        </div>
      </div>

      {/* Recovery Head */}
      <div className="full-content">
      <div className="form-row">
        <label><span className="required">R</span>ecovery Head</label>
        <div className="input recoveryHead">
          <select
          id='recoveryHead'
            name="recoveryHead"
            value={form.recoveryHead}
            onChange={handleChange}
            
          >
            <option value=""></option>
            <option value="Advance Recovery">Advance Recovery</option>
          </select>
            </div>
            </div>
            <div className="main-error">
          {touched.recoveryHead && errors.recoveryHead && (
            <div className="error">{errors.recoveryHead}</div>
          )}
        </div>
      </div>

      {/* Description */}
        <div className="full-content">
      <div className="form-row">
        <label><span className="required">D</span>escription</label>
        <div className="input description">
          <textarea
          id='description'
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="1"
            cols="1"
          />
            </div>
            </div>
            <div className="main-error">
          {touched.description && errors.description && (
            <div className="error">{errors.description}</div>
          )}
        </div>
      </div>

      {/* Active Date */}
      
      <div className="form-row">
        <label className='active-date'>Active Date</label>
        <div className="input activeDate">
            <input
            id='activeDate'
            type="date"
            name="activeDate"
            value={form.activeDate}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Authorization */}
      <div className="form-row">
        <label>Authorization</label>
        <div className="input authorization">
          <select
          id='authorization'
            name="authorization"
            value={form.authorization}
            onChange={handleChange}
          >
            <option value="ENTRY" >ENTRY</option>
            <option value="MANAGER">MANAGER</option>
          </select>
        </div>
      </div>
    </div>

    <div className="form-buttons">
      <button className="save-btn" onClick={handleSubmit}><FaSave size={20}  /></button>
      <button className="cancel-btn" onClick={handleClear}><MdOutlineCancel  size={20}  /></button>
    </div>
  </div>
  {/* {isOpenForm && (<div className="modal-backdrop"><AdvanceTypeForm /></div>
)} */}

</div>

  );
}

export default AdvanceTypeForm;
