import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../NewsCard';

const CategoryNews = () => {
    const{id}=useParams();
    const data=useLoaderData();
    const [category, setCategory]=useState([]);

    // console.log(id,data )

    useEffect(()=>{
        if(id == '0'){
            setCategory(data)
            return;
        }
        else if(id== '1'){
            const filterData=data.filter((news)=>news.others.is_today_pick===true )
            setCategory(filterData)
        }
        else{
            const filterData=data.filter((news)=>news.category_id == id )
        console.log(filterData)
        setCategory(filterData)
        }
        
    },[data,id])
    return (
        <div>
            <h2 className='font-bold mb-5'>Total <span className='text-secondary'> {category.length} </span>news found</h2>
            <div className='grid grid-cols-1 gap-5'>
            {
                category.map(news=> <NewsCard news={news} key={news.id}></NewsCard> )
            }
            </div>

        </div>
    );
};

export default CategoryNews;