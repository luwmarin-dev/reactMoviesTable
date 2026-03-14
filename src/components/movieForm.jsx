import { replace } from 'lodash';
import React, { Component } from 'react';
import { useParams,useNavigate } from 'react-router-dom';

const MovieForm = () => {
    const match = useParams()
    const navigate = useNavigate()
    return (
         <div>
            <h1>Movie Form {match.id}</h1> 
            <button className="btn btn-primary"
             onClick={()=>navigate('/movies', {replace: true})}>Save</button>
         </div>
     );
}
 
export default MovieForm;