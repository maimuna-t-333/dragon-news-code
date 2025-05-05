import React from 'react';
import { Navigate } from 'react-router';

const Home = () => {
    return (
        <div>
            <h2>Home page</h2>
            <Navigate to='/category/0'></Navigate>
        </div>
    );
};

export default Home;