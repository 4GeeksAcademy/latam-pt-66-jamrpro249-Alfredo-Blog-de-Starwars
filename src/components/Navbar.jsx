import React from "react";
import { Link } from "react-router-dom";
import starwarsImage from "../assets/img/star-wars.png";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Navbar = () => {
    const { store, dispatch } = useGlobalReducer();
    const { favorites } = store;

    return (
        <nav className="navbar navbar-light bg-dark mb-3 p-3">
            <Link to="/">
                <img src={starwarsImage} style={{ width: "80px" }} alt="Star Wars Logo" />
            </Link>

            <div className="ml-auto">
                <div className="dropdown">
                    <button
                        className="btn btn-primary dropdown-toggle"
                        type="button"
                        id="dropdownMenuButton"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                    >
                        Favorites <span className="badge bg-secondary">{favorites.length}</span>
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuButton">
                        {favorites.length > 0 ? (
                            favorites.map((fav, index) => (
                                <li key={index} className="dropdown-item d-flex justify-content-between align-items-center">
                                    <span>{fav.name}</span>
                                    <i
                                        className="fa-solid fa-trash-can text-danger"
                                        style={{ cursor: "pointer", marginLeft: "10px" }}
                                        onClick={() => dispatch({ type: 'REMOVE_FAVORITE', payload: fav.name })}
                                    ></i>
                                </li>
                            ))
                        ) : (
                            <li className="dropdown-item text-center text-muted">(Empty)</li>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};


