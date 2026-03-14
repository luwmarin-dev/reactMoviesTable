import React, { Component } from 'react';
import Joi from "joi";
import Form from './common/form';


class LoginForm extends Form {
    state = {
        data: { username: '', password: '' },
        errors: {}
    }
    // 1. Wrap your schema in Joi.object()
    schema = Joi.object({
        username: Joi.string().required().label("Username"),
        password: Joi.string().required().label("Password")
    });

    // username = React.createRef();
    //ref is used to get the value of an input field without using state. It is a way to access the DOM element directly.
    
    doSubmit = () => {
        console.log('Submitted');
    }

    
    render() { 
        
        return (
            <div>
                <h1>Login</h1>

                <form onSubmit={this.handleSubmit} action="">
                   {this.renderInput("username","Username")}
                   {this.renderInput("password","Password", "password")}  
                   {this.renderButton("Login")}
                </form>
            </div>
        );
    }
}
 
export default LoginForm;