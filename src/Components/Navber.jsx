import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import User from '../assets/user.png'
import { AuthContext } from '../Provider/AuthProvider';

const Navber = () => {
    const {user,logOut}=use(AuthContext)
    const handleLogOut=()=>{
        // console.log('user trying to  logout')
        logOut().then(() => {
            alert('logged out')
          }).catch((error) => {
            // console.log(error)
          });
    }
    return (
        <div className='flex justify-between items-center text-accent'>
            <div className=''>{user && user.email}</div>
            <div className='nav flex gap-3'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>
            </div>
            <div className='login-btn flex gap-3'>
                <img src={User} alt="" />
                {
                    user? (<button onClick={handleLogOut} className='btn btn-primary px-10'>LogOut</button>) : (<Link to='/auth/login' className='btn btn-primary px-10'>Login</Link>)
                }
                
            </div>
        </div>
    );
};

export default Navber;