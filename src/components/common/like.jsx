import React, { Component } from 'react';

//as an input = liked = true/false
//output = onClick a heart icon (full/empty)

const Like = (props) => {
 let classes = 'fa fa-heart';
        if(!props.liked) classes += '-o';    
        return (
            <i onClick={props.onClick} style={{cursor:"pointer"}} className={classes} aria-hidden="true"></i>
        );
}
export default Like;
