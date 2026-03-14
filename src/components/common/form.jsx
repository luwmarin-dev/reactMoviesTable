import React, { Component } from 'react';
import Joi from "joi";
import Input from './input';
import Select from './select';

class Form extends Component {
    state = { 
        data: {},
        errors: {}
     };
    validate = () =>{
        const options = { abortEarly: false };

     // 2. Call validate() ON the schema object
    const { error } = this.schema.validate(this.state.data, options);

    // 3. If Joi finds no errors, return null
    if (!error) return null;

    // 4. Transform Joi's error array into your errors object
    const errors = {};
    for (let item of error.details) {
        errors[item.path[0]] = item.message;
    }

    return errors;
    }


    //mosh old react
    // validateProperty = ({name,value}) =>{
       
    //     const obj = {[name]:value};
    //     const schema = {[name]: this.schema[name]}
    //     const {error} = Joi.validate(obj,schema)
    //     return error ? error.details[0].message : null;
    // }


//new react
    validateProperty = ({ name, value }) => {
    // 1. Create the data object for the single field
    const obj = { [name]: value };

    // 2. Extract the specific rule from your main Joi schema
    // and wrap it in a new Joi object
    const propertySchema = Joi.object({
        [name]: this.schema.extract(name)
    });

    // 3. Call validate on the new propertySchema
    const { error } = propertySchema.validate(obj);

    // 4. Return the message or null
    return error ? error.details[0].message : null;
};

    handleSubmit = (e) => {
        e.preventDefault();

        // Call the server
        console.log('Submitted');
        // const username = this.username.current.value;
        // console.log(username);

        //errors
        const errors = this.validate(); 
        this.setState({errors: errors || {} });
        if(errors) return;
        
        this.doSubmit();
    }


    handleChange = ({currentTarget:input}) => {

        const errors = {...this.state.errors};
        const errorMessage = this.validateProperty(input);
        if(errorMessage) errors[input.name] = errorMessage;
        else delete errors[input.name];

        const data = { ...this.state.data };
        // FIX: If the input type is "number", convert the string to a number
        // We use parseFloat or Number, but only if the value isn't empty
        data[input.name] = input.type === 'number' && input.value !== "" 
        ? Number(input.value) 
        : input.value;

  this.setState({ data, errors });
    }

    renderButton(label){
        return(
              <button disabled={this.validate()} type="submit" className="btn btn-primary mt-2">{label}</button>
        )
    }

    renderInput(name,label, type = "text"){
        const { data,errors } = this.state;

        return(
             <Input name={name} 
                    type={type}
                    label={label} 
                    value={data[name]} 
                    onChange={this.handleChange}
                    error={errors[name]}
                    />

        )
    }

    renderSelect(name,label, options){
        const { data,errors } = this.state;
        return(
            <Select name={name} 
                    label={label} 
                    options={options} 
                    value={data[name]} 
                    onChange={this.handleChange}
                    error={errors[name]}
                    />
        )
    }


}
 
export default Form;