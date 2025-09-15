import React from "react";
import { useState } from "react";
import "../style/AdvanceRecocery.css"; 
import Main from './Main'
import { BsGrid3X3GapFill } from "react-icons/bs";
import { FaListUl } from "react-icons/fa";
import { FaRegObjectGroup } from "react-icons/fa";
import { IoIosSearch } from "react-icons/io";
import Search from "./Search";
import AdvanceTypeForm from "./AdvanceTypeForm";

const advanceTypes = [
  {
    code: "MA",
    name: "Medical Advance",
    shortName: "MA",
    description: "Advance for medical reasons",
    activeDate: "2025-08-20",
  },
  {
    code: "OA",
    name: "Other Advance",
    shortName: "OA",
    description: "Other advances",
    activeDate: "2025-08-20",
  },
  {
    code: "SA",
    name: "Salary Advance",
    shortName: "SA",
    description: "Salary advance returnable",
    activeDate: "2025-08-20",
  },
  {
    code: "TA",
    name: "Travel Advance",
    shortName: "TA",
    description: "Advance for travel",
    activeDate: "2025-08-20",
  },
];

const AdvanceTypeList = () => {
    const [boxView, setBoxView] = useState(true);
    const [ListView, setListView] = useState(false);
    const [searchTerm, setSearchTerm] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const toggleForm = () => setShowForm(prev => !prev);
  return (
    <div className="advance-type-page">
    <div className="header-section">
        <h2>Advance Type</h2>
        <div className="view-icons">
            <div className="icons">
            <BsGrid3X3GapFill size={24}  
            onClick={() => {setBoxView(!boxView); setListView(false);}}
            style={boxView ? { color: '#188bd8' } : undefined}
            />
            </div>
            <div className="icons">
            <FaListUl size={24} 
            onClick={() => {setListView(true); setBoxView(false);}}
             style={ListView ?  { color: '#188bd8' }:undefined }
            />
            </div>
            <div className="icons">
            <FaRegObjectGroup size={24}onClick={() => {setSearchTerm(!searchTerm)}}/>
            </div>
            
        <div className="search-box">
            <input type="text" placeholder="Search here ..." />
            <div className="search-icon">
                <IoIosSearch size={22} style={{ marginLeft: '21px' }}  /></div>
        </div>
        </div>
    </div>
    <div className={`slide-container ${searchTerm ? 'show' : 'hide'}`}>
        
      <Search/>
        
        </div>
      <div className="card-grid"
      style={boxView ? { display:'flex',flexDirection:'row' } : ListView ? { display:'flex',flexDirection:'column' } : undefined}
      >
        {advanceTypes.map((item) => (
          <div className="advance-card" 
          style={ ListView ? { width: '96%', marginRight: '20px'} : undefined}
          key={item.code}>
            <div className="card-header">
              <span className="code">{item.code}</span>
              <div>
              <span className="check-icon">✔</span>
              <span className="date">{item.activeDate}</span></div>
            </div>
            <div className="card-title">{item.name}</div>
            <div className="card-shortname">{item.shortName}</div>
            <div className="card-description">{item.description}</div>
          </div>
        ))}
      </div>
          <Main toggleForm={toggleForm}/>
           {showForm && <AdvanceTypeForm toggleForm={toggleForm}/>}
    </div>
  );
};

export default AdvanceTypeList;
