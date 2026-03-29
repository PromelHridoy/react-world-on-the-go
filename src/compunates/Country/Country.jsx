import React, { useState } from 'react';
import './country.css'

const Country = ({ country, handleVisitedCountries, handleVisitedFlags }) => {
    const [visited, setVisited] = useState(0)
    // console.log(country.area.area);
    // console.log(handleVisitedCountries);
    

    const handleVisited = () => {
        // console.log("visited");
        // setVisited(true);
        //Basic system
        // if(visited){
        //     setVisited(false);
        // }else{
        //     setVisited(true)
        // }
        //Second system
        // setVisited(visited? false: true)
        //third system
        setVisited(!visited)
        handleVisitedCountries(country)
    }
    
    return (
        // <div className={`country border-lg text-center ${visited ?"country-visited" : "country not visited"}`}>
        <div className={`country ${visited && "country-visited"}`}>
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h2>Name: {country.name.common}</h2>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} {country.area.area > 300000 ? "Big Country" : "Small Country"}</p>
            <button onClick={handleVisited}>
                {visited ? "Visited" : "Not Visited"
                }
            </button>
            <button onClick={() => {handleVisitedFlags(country?.flags?.flags?.png)}}>Add Visited Flag</button>
        </div>
    );
};

export default Country;

/**
 * . inline css (style object)
 * 2. c
 */