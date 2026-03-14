import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Details = () => {
    const { store } = useGlobalReducer();
    const { characters, planets, vehicles } = store;
    
    const { nature, id } = useParams(); 
    const [item, setItem] = useState(null);

    useEffect(() => {
        let source = [];
        if (nature === "characters") source = characters;
        else if (nature === "planets") source = planets;
        else if (nature === "vehicles") source = vehicles;

        const foundItem = source.find(element => element.uid == id);
        setItem(foundItem);
    }, [nature, id, characters, planets, vehicles]);

    const getImgFolder = () => {
        if (nature === "characters") return "characters";
        if (nature === "planets") return "planets";
        return "vehicles";
    };

    if (!item) return <div className="text-center text-white mt-5">Cargando detalles...</div>;

    return (
        <div className="container mt-5">
            <div className="card mb-3 bg-dark text-light border-0">
                <div className="row g-0">
                    <div className="col-md-6">
                        <img 
                            src={`https://starwars-visualguide.com/assets/img/${getImgFolder()}/${id}.jpg`} 
                            className="img-fluid rounded-start" 
                            alt={item.properties?.name} 
                            onError={(e) => e.target.src = "https://starwars-visualguide.com/assets/img/big-placeholder.jpg"}
                        />
                    </div>
                    <div className="col-md-6 d-flex align-items-center">
                        <div className="card-body text-center">
                            <h1 className="card-title mb-4">{item.properties?.name}</h1>
                            <p className="card-text px-3">
                                Star Wars es una franquicia épica que nos transporta a una galaxia muy, muy lejana. 
                                Aquí puedes ver los detalles específicos de <strong>{item.properties?.name}</strong>.
                            </p>
                        </div>
                    </div>
                </div>

                <hr className="bg-danger border-2 border-top border-danger" />

                <div className="container-fluid text-danger text-center p-3">
                    <div className="row fw-bold border-bottom pb-2 mb-2">
                        {nature === "characters" ? (
                            <>
                                <div className="col">Name</div><div className="col">Birth Year</div><div className="col">Gender</div><div className="col">Height</div><div className="col">Skin Color</div><div className="col">Eye Color</div>
                            </>
                        ) : nature === "planets" ? (
                            <>
                                <div className="col">Name</div><div className="col">Climate</div><div className="col">Population</div><div className="col">Orbital Period</div><div className="col">Rotation Period</div><div className="col">Diameter</div>
                            </>
                        ) : (
                            <>
                                <div className="col">Name</div><div className="col">Model</div><div className="col">Class</div><div className="col">Cost</div><div className="col">Length</div><div className="col">Passengers</div>
                            </>
                        )}
                    </div>
                    <div className="row text-white">
                        {nature === "characters" ? (
                            <>
                                <div className="col">{item.properties?.name}</div><div className="col">{item.properties?.birth_year}</div><div className="col">{item.properties?.gender}</div><div className="col">{item.properties?.height}</div><div className="col">{item.properties?.skin_color}</div><div className="col">{item.properties?.eye_color}</div>
                            </>
                        ) : nature === "planets" ? (
                            <>
                                <div className="col">{item.properties?.name}</div><div className="col">{item.properties?.climate}</div><div className="col">{item.properties?.population}</div><div className="col">{item.properties?.orbital_period}</div><div className="col">{item.properties?.rotation_period}</div><div className="col">{item.properties?.diameter}</div>
                            </>
                        ) : (
                            <>
                                <div className="col">{item.properties?.name}</div><div className="col">{item.properties?.model}</div><div className="col">{item.properties?.vehicle_class}</div><div className="col">{item.properties?.cost_in_credits}</div><div className="col">{item.properties?.length}</div><div className="col">{item.properties?.passengers}</div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};


