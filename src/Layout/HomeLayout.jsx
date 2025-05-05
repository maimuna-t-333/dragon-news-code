import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Header from '../Components/Header';
import LatestNews from '../Components/LatestNews';
import Navber from '../Components/Navber';
import LeftAside from '../Components/HomeLayout/LeftAside';
import RightAside from '../Components/HomeLayout/RightAside';
import Loading from '../Components/Pages/Loading';

const HomeLayout = () => {
    const {state}=useNavigation()
    return (
        <div>
            <header>
                <Header></Header>
                {import.meta.env.VITE_name}
                <section className='w-11/12 mx-auto my-3'>
                <LatestNews></LatestNews>
                
                </section>
                <section  className='w-11/12 mx-auto my-3'>
                <Navber></Navber>
                </section>
                
            </header>
            <main className='w-11/12 mx-auto my-3  grid grid-cols-12 gap-5'>
                
                <aside className='col-span-3 sticky top-0 h-fit'>
                    <LeftAside></LeftAside>
                </aside>
                <section className="main col-span-6">
                    
                    {state=='loading'? <Loading></Loading> : <Outlet></Outlet> }
                </section>
                <aside className='col-span-3 sticky top-0 h-fit'>
                    <RightAside></RightAside>
                </aside>
            </main>
        </div>
    );
};

export default HomeLayout;