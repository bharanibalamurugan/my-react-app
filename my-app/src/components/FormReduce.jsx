import React, { useReducer } from 'react'

const initialState = {
    name: '',
    email: '',
    phone: ''
}

function reducer(state, action) {
    return {
        ...state,[action.field]: [action.value]
    }
}

function FormReducer() {
    const [state, dispatch] = useReducer(reducer, initialState);

    const updateData = (e) => {
        dispatch({
            field: e.target.name,
            value: e.target.value
        });
    }

    return (
        <div>
            <h2>User Registration Form</h2>

            <input name='name' placeholder='name' onChange={updateData} /><br /><br />
            <input name='email' placeholder='email' onChange={updateData} /><br /><br />
            <input name='phone' placeholder='phone' onChange={updateData} /><br /><br />

            <p>Name: {state.name}</p>
            <p>Email: {state.email}</p>
            <p>Phone: {state.phone}</p>
        </div>
    )
}

export default FormReducer;
