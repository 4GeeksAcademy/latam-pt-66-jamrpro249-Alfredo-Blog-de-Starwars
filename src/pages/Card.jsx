import React from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Cards = (props) => {
    const { dispatch } = useGlobalReducer();

    const { name } = props.item;

    const errorHandler = (event) => {
        event.target.src = "";
    };

    return (
        <div className="card bg-secondary m-2" style={{ minWidth: "20rem" }}>
            <img 
                src={props.img} 
                className="card-img-top" 
                alt={name} 
                onError={errorHandler}
            />
            <div className="card-body text-white">
                <h4 className="text-start"><strong>{name}</strong></h4>
                
                {props.type === "planets" ? (
                    <>
                        <p className="text-start m-0">Population: {props.item.population}</p>
                        <p className="text-start m-0">Terrain: {props.item.terrain}</p>
                    </>
                ) : props.type === "vehicles" ? (
                    <>
                        <p className="text-start m-0">Model: {props.item.model}</p>
                        <p className="text-start m-0">Class: {props.item.vehicle_class}</p>
                    </>
                ) : (
                    <>
                        <p className="text-start m-0">Gender: {props.item.gender}</p>
                        <p className="text-start m-0">Eye-Color: {props.item.eye_color}</p>
                        <p className="text-start">Hair-Color: {props.item.hair_color}</p>
                    </>
                )}

                <div className="btnSection d-flex justify-content-between pt-2 mt-4">
                    <Link 
                        to={`/details/${props.type}/${props.id}`} 
                        className="btn btn-outline-dark border-3"
                    > 
                        Learn More! 
                    </Link>

                    <button
                        type="button"
                        className="btn btn-outline-danger border-3" 
                        onClick={() => dispatch({ type: 'ADD_FAVORITE', payload: props.item })}
                    >
                        <i className="fa-regular fa-heart" />
                    </button>
                </div>
            </div>
        </div>
    );
};


