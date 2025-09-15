// import React, { useState } from 'react';
import '../style//Main.css'; // optional: external CSS
import { FaSave } from 'react-icons/fa';
import { MdOutlineCancel } from "react-icons/md";
import { MdAddCard } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { RiDeleteBinLine } from "react-icons/ri";
import { MdLocalPrintshop } from "react-icons/md";
import { GrNewWindow } from "react-icons/gr";

function Main ({ toggleForm }){

  return (
    <div className="main-container">
          <div className="form-actions">
            <button type="submit" disabled> <FaSave size={20} style={{ marginRight: '6px' }} /><span className='save'>Save</span></button>
          </div>
           <div className="form-actions">
            <button type="reset"> <MdOutlineCancel  size={20} style={{ marginRight: '6px' }} /><span className='cancel'>Cancel</span></button>
          </div>
          <div onClick={toggleForm} className="form-actions">
            <button type="new"> <MdAddCard size={20} style={{ marginRight: '4px' }} /><span className='new'>New Page</span></button>
          </div>
          <div className="form-actions">
            <button type="search" disabled> <FaSearch  size={20} style={{ marginRight: '4px' }} /><span className='search'>Search</span></button>
          </div>
          <div className="form-actions">
            <button type="delete" disabled> <RiDeleteBinLine  size={24} style={{ marginRight: '4px' }} /><span className='delete'>Delete</span></button>
          </div>
          <div className="form-actions">
            <button type="print" disabled> <MdLocalPrintshop  size={24} style={{ marginRight: '4px' }}/><span className='print'>Print</span></button>
          </div>
    </div>
  );
}

export default Main;
