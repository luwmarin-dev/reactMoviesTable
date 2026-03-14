import React, { Component } from 'react';
import Joi from "joi";
import Form from './common/form';

class RegisterForm extends Form {
    state = {
        data: { username: '', password: '', name: '' },
        errors: {}
    }
    // 1. Wrap your schema in Joi.object()
    schema = Joi.object({
        username: Joi.string().required().email().label("Username"),
        password: Joi.string().required().min(5).label("Password"),
        name: Joi.string().required().label("Name")
    });

    doSubmit = () => {
        console.log('Submitted');
    }

    
    render() {  
        return (
            <div>
                <h1>Register</h1>
                <form onSubmit={this.handleSubmit} action="">
                        {this.renderInput("username","Username")}
                        {this.renderInput("password","Password", "password")}
                        {this.renderInput("name","Name")}
                        {this.renderButton("Register")}
                </form>
            </div>
         );
    }
}
 
export default RegisterForm;