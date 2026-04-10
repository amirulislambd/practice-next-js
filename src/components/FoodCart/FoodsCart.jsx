import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const FoodsCart = ({food}) => {

    const {id,dish_name,image_link,price,rating,origin_and_popularity}=food

    return (
        <div className="card bg-base-100  shadow-sm">
        <figure>
          <Image
          className='object-contain overflow-hidden'
          width='200'
          height='200'
            src={image_link}
            alt={dish_name} />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {dish_name}
            <div className="badge badge-secondary">{rating}</div>
          </h2>
          <p>{origin_and_popularity}</p>
          <div className="card-actions justify-end">
            <Link href={`foods/${id}`}>
            <button className="btn btn-primary">Show Details</button>
            </Link>
          </div>
        </div>
      </div>
    );
};

export default FoodsCart;