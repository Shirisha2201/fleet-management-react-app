import React from "react";
function FleetCard({fleet, onUpdateDriver, onToggle, onDelete}){
    return(
        <div style={{border:"1px solid gray", padding:10}}>
            <p>Reg No: {fleet.regNo}</p>
            <p>Category: {fleet.category}</p>
            <p>Driver: {fleet.driver}</p>
            <p>Status:{fleet.status}</p>

            <button onClick={()=>onUpdateDriver(fleet.id)}>Update Driver</button>
            <button onClick={()=>onToggle(fleet.id)}>Toggle status</button>
            <button onClick={()=>onDelete(fleet.id)}>Delete</button>
        </div>
    );
}
export default React.memo(FleetCard);