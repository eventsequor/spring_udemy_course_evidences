import React from "react";

export function HelloWorld({ user, id }) {

    const name = 'Pepe';

    return (
        <React.Fragment>
            <h1>Hi world!</h1>
            <div>My friend {user} with id {id}</div>
        </React.Fragment>
    );
}

export const HelloWorld2 = (props) => {
    console.log(props);

    return (
        <>
            <h1>{props.title}!</h1>
            <div>How is going all {props.user} with id {props.id}</div>
        </>
    );
}

export function HelloWorld3({ user, id, title = 'Hello world!' }) {

    const name = 'Pepe';

    return (
        <React.Fragment>
            <h1>{title}</h1>
            <div>My friend {user.name} with id {id}</div>
        </React.Fragment>
    );
}


export function HelloWorld4({ user, id, title = 'Hello world!' }) {

    const name = 'Pepe';

    return (
        <React.Fragment>
            <h1>{title}</h1>
            <div>My friend {JSON.stringify(user)} with id {id}</div>
        </React.Fragment>
    );
}

// Prop types

import PropTypes from "prop-types";

export function HelloWorld5({ user, id, title = 'Hello world!' }) {

    const name = 'Pepe';

    return (
        <React.Fragment>
            <h1>{title}</h1>
            <div>My friend {user} with id {id}</div>
        </React.Fragment>
    );
}

HelloWorld5.propTypes = {
    title: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired
}

HelloWorld5.defaultProps = {
    title: 'Hello by default'
}
