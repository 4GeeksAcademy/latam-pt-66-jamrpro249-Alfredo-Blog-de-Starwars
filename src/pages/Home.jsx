import React, { useEffect, useRef } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx"; 
import { Cards } from "../pages/Card.jsx"; 

export const Home = () => {
    const { store, dispatch } = useGlobalReducer();
    const { characters, planets, vehicles } = store;

    const isFetching = useRef(false);

    const fetchDetailedData = async (url) => {
        const res = await fetch(url);
        const data = await res.json();
        
        return await Promise.all(
            data.results.map(async (item) => {
                const detailRes = await fetch(item.url);
                const detailData = await detailRes.json();
                return detailData.result;
            })
        );
    };

    const loadInitialData = async () => {
        if (isFetching.current) return;
        isFetching.current = true;

        try {
            if (characters.length === 0) {
                const detailedChars = await fetchDetailedData("https://www.swapi.tech/api/people/");
                dispatch({ type: 'SET_CHARACTERS', payload: detailedChars });
            }
            if (planets.length === 0) {
                const detailedPlanets = await fetchDetailedData("https://www.swapi.tech/api/planets/");
                dispatch({ type: 'SET_PLANETS', payload: detailedPlanets });
            }
            if (vehicles.length === 0) {
                const detailedVehicles = await fetchDetailedData("https://www.swapi.tech/api/vehicles/");
                dispatch({ type: 'SET_VEHICLES', payload: detailedVehicles });
            }
        } catch (error) {
            console.error("Error loading Star Wars data:", error);
        } finally {
            isFetching.current = false;
        }
    };

    useEffect(() => {
        loadInitialData();
    }, []);

    return (
        <div className="bg-dark d-flex flex-column p-4">
            <h1 className="tittleCharacter text-danger mb-4"><strong>Characters</strong></h1>
            <div className="fatherCharacter d-flex overflow-auto pb-3">
                {characters && characters.length > 0 ? (
                    characters.map((character) => (
                        <Cards 
                            key={character.uid} 
                            img={`https://starwars-visualguide.com/assets/img/characters/${character.uid}.jpg`}
                            item={character.properties} 
                            type="characters" 
                            id={character.uid} 
                        />
                    ))
                ) : (
                    <div className="spinner-border text-danger" role="status"><span className="visually-hidden">Loading...</span></div>
                )}
            </div>

            <div className="Planets mt-5">
                <h1 className="tittleCharacter text-danger mb-4"><strong>Planets</strong></h1>
                <div className="fatherCharacter d-flex overflow-auto pb-3">
                    {planets && planets.length > 0 ? (
                        planets.map((planet) => (
                            <Cards 
                                key={planet.uid} 
                                img={`https://starwars-visualguide.com/assets/img/planets/${planet.uid}.jpg`} 
                                item={planet.properties} 
                                type="planets" 
                                id={planet.uid} 
                            />
                        ))
                    ) : (
                        <div className="spinner-border text-danger" role="status"><span className="visually-hidden">Loading...</span></div>
                    )}
                </div>
            </div>

            <div className="Vehicles mt-5">
                <h1 className="tittleCharacter text-danger mb-4"><strong>Vehicles</strong></h1>
                <div className="fatherCharacter d-flex overflow-auto pb-3">
                    {vehicles && vehicles.length > 0 ? (
                        vehicles.map((vehicle) => (
                            <Cards 
                                key={vehicle.uid} 
                                img={`https://starwars-visualguide.com/assets/img/vehicles/${vehicle.uid}.jpg`} 
                                item={vehicle.properties} 
                                type="vehicles" 
                                id={vehicle.uid} 
                            />
                        ))
                    ) : (
                        <div className="spinner-border text-danger" role="status"><span className="visually-hidden">Loading...</span></div>
                    )}
                </div>
            </div>
        </div>
    );
};
