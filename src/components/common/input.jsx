import React, { Component } from 'react';

const Input = ({ name,label,error, value, ...rest }) => {
    return ( 
         <div className="form-group">
                        <label htmlFor={name}>{label}</label>
                        <input 
                        {...rest}
                        value={value !== undefined && value !== null ? value : ''}
                        className="form-control"
                        name={name}
                        id={name} />
                        {error && <div className="alert alert-danger">{error}</div>}
                    </div>
     );
}
 
export default Input;