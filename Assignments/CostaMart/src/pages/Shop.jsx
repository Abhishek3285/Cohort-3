import React, { useContext } from 'react'
import { MyStore } from '../context/MyContext'
import ProductCard from '../components/ProductCard';

const Shop = () => {
  const {products} = useContext(MyStore)
  return <div className='grid grid-cols-4 gap-4 py-10'>
    {
      products.map((val) => {
        return <ProductCard key={val.id} product={val}  />
      })
    }
  </div>;
}

export default Shop