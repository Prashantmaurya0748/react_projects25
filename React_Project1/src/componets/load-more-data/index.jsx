import React from 'react'
import { useState,useEffect } from 'react';
const LoadMoreData = () => {

    const [loading, setLoading] = useState(false);
    const [products, setProducts] = useState([]);
    const [count, setCount] = useState(0);
    const [disabledButton, setDisabledButton] = useState(false);

    const  fetchProducts = async()=>{
        try{
            setLoading(true);
            let responce = await fetch(`https://dummyjson.com/products?limit=20&skip=${count===0 ? 0 : count*20}`)
            let result= await responce.json();
            console.log(result);

            if(result && result.products && result.products.length){
                setProducts([...products,...result.products]);
                setLoading(false);
            }
            
        }catch(e){
                console.log(e);
                setLoading(false);
        }
    }

    useEffect(()=>{
            fetchProducts();
    },[count])  

    useEffect(()=>{
        if(products.length === 100){
            setDisabledButton(true);
        }
    })
    if(loading){
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
                <div className="flex items-center gap-3 rounded-2xl bg-white px-6 py-4 text-slate-700 shadow-lg">
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-600"></span>
                    <p className="font-medium">Loading data! Please wait</p>
                </div>
            </div>
        )
    }
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
            <h1 className="mb-8 text-center text-3xl font-bold text-slate-900">
                Product Collection
            </h1>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {
                    products && products.length ?
                    products.map((item)=>
                        <div
                            key={item.id}
                            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            <img
                                src={item.thumbnail}
                                alt={item.title}
                                className="h-52 w-full object-cover"
                            />
                            <div className="p-5">
                                <p className="text-lg font-semibold text-slate-800">
                                    {item.title}
                                </p>
                            </div>
                        </div>
                    )
                    : null
                }
            </div>

            <div className="mt-10 flex flex-col items-center gap-3">
                <button
                    disabled={disabledButton}
                    onClick={() => setCount((previousCount) => previousCount + 1)}
                    className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-md transition duration-200 hover:bg-indigo-700 hover:shadow-lg active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-400 disabled:text-slate-100 disabled:shadow-none"
                >
                    {disabledButton ? "All products loaded" : "Load more Products"}
                </button>
                {disabledButton &&
                    <p className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700">
                        You have reached the maximum of 100 products
                    </p>
                }
            </div>
        </div>
    </div>
  )
}

export default LoadMoreData;
