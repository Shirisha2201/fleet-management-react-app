import { useState, useCallback } from "react";
import FleetCard from "../components/FleetCard";

function Admin(){
    const[fleets, setFleets] = useState([]);
    const[form, setForm] = useState({
        regNo: "",
        category:"",
        driver:"",
        status:"Available",
    });

    const handleChange = (e)=>{
        setForm({...form, [e.target.name]:e.target.value});
    };

    const addFleet = ()=>{
        if(!form.regNo || !form.category || !form.driver){
            alert("All fields are required");
            return;
        }

        setFleets([...fleets,{...form, id:Date.now()}]);
        setForm({regNo:"", category:"",driver:"",status:"Available"});
    };

    const updateDriver=useCallback((id)=>{
        const newDriver = prompt("Enter new driver name");
        if(!newDriver||!newDriver.trim()) return;

        setFleets((prev)=>
            prev.map((f)=>
            f.id===id?{...f, driver:newDriver}:f
    )
);
    },[]);

    const toggleAvailability = useCallback((id)=>{
        setFleets((prev)=>
        prev.map((f)=>
        f.id===id
    ?{
        ...f,
        status:f.status==="Available"?"Unavailable":"Available",
    }
:f
)
);
    },[]);

    const deleteFleet = useCallback((id)=>{
        if(window.confirm("Are you sure?")){
            setFleets((prev)=> prev.filter((f)=> f.id!==id));
        }
    },[]);

    return(
        <div>
            <h2>Admin Dashboard</h2>
            <div>
                <input
                name="regNo"
                placeholder="Vehicle Reg No"
                value={form.regNo}
                onChange={handleChange}
                />

                <select name="category" value={form.category} onChange={handleChange}>
                    <option value="">Select Category</option>
                    <option>Auto</option>
                    <option>Car</option>
                    <option>Truck</option>
                    <option>Bus</option>
                </select>

                <input
                name="driver"
                placeholder="Driver name"
                value={form.driver}
                onChange={handleChange}
                />

                <select name="status" value={form.status} onChange={handleChange}>
                    <option>Available</option>
                    <option>Unavailable</option>
                </select>

                <button onClick={addFleet}>Add Fleet</button>
            </div>
            <div style={{display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:10}}>
                {fleets.map((fleet)=>(
                    <FleetCard
                    key={fleets.id}
                    fleet={fleet}
                    onUpdateDriver={updateDriver}
                    onToggle = {toggleAvailability}
                    onDelete={deleteFleet}
                    />
                ))}
            </div>
        </div>
    );
}
export default Admin;