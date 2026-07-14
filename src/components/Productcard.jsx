import React from 'react'
import "../styles/Productcard.css"
import { memo } from 'react'

const Productcard = ({product}) => {
  return (
    <div className='pro-card'>
        <img src={product.image} alt={product.title}
        width="150" />
        <h3>{product.title}</h3>
        <p>
            <span>price :</span> ${product.price}
        </p>
        <p>
            <span>category :</span> ${product.category}
        </p>
        <p>{product.description}</p>
    </div>
  )
}

export default memo(Productcard)
