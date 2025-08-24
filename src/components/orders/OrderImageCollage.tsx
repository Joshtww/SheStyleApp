import React from 'react';
import { Product } from '../../types';

interface OrderImageCollageProps {
  products: Product[];
}

const OrderImageCollage: React.FC<OrderImageCollageProps> = ({ products }) => {
  const count = products.length;

  if (count === 0) {
    return (
      <div className="w-full h-full bg-gray-700 flex items-center justify-center">
        <span className="text-xs text-gray-400">No Image</span>
      </div>
    );
  }

  const getImageUrl = (product: Product) => product.productImageUrl?.trim() || 'https://via.placeholder.com/96';

  if (count === 1) {
    return (
      <img
        src={getImageUrl(products[0])}
        alt={products[0].productName}
        className="w-full h-full object-cover"
      />
    );
  }

  if (count === 2) {
    return (
      <div className="w-full h-full flex">
        <img src={getImageUrl(products[0])} alt={products[0].productName} className="w-1/2 h-full object-cover" />
        <img src={getImageUrl(products[1])} alt={products[1].productName} className="w-1/2 h-full object-cover" />
      </div>
    );
  }

  if (count === 3) {
    return (
      <div className="w-full h-full flex">
        <img src={getImageUrl(products[0])} alt={products[0].productName} className="w-1/2 h-full object-cover" />
        <div className="w-1/2 h-full flex flex-col">
          <img src={getImageUrl(products[1])} alt={products[1].productName} className="h-1/2 w-full object-cover" />
          <img src={getImageUrl(products[2])} alt={products[2].productName} className="h-1/2 w-full object-cover" />
        </div>
      </div>
    );
  }

  // 4 or more products
  const remainingCount = count - 4;
  return (
    <div className="w-full h-full grid grid-cols-2 grid-rows-2">
      <img src={getImageUrl(products[0])} alt={products[0].productName} className="w-full h-full object-cover" />
      <img src={getImageUrl(products[1])} alt={products[1].productName} className="w-full h-full object-cover" />
      <img src={getImageUrl(products[2])} alt={products[2].productName} className="w-full h-full object-cover" />
      <div className="relative w-full h-full">
        <img src={getImageUrl(products[3])} alt={products[3].productName} className="w-full h-full object-cover" />
        {remainingCount > 0 && (
          <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
            <span className="text-white font-bold text-lg">+{remainingCount}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderImageCollage;