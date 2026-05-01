import React ,{useState} from "react";
function SearchBar({onSearch}){
    const[city, setcity] = useState("");

    const handleSubmit=(e)=>{
        e.preventDefault();
        if (city.trim()!==""){
            onSearch(city);
            setcity("");
        }
    };

return( 
    <form onSubmit={handleSubmit} className="search-bar">
        <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e)=>setcity(e.target.value)}
        />
        <button type="submit">Search</button>
        

    </form>
);
}
export default SearchBar;


