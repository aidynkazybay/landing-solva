// libraries
import type { FC } from 'react';
// components
import ProductsItem from 'components/Products/Item';
// constants
import { PRODUCTS } from 'constants/products';

type ProductsProps = {};

const Products: FC<ProductsProps> = () => (
  <section className="products section">
    <div className="products-inner">
      <h2 className="products-title">
        Рекомендуемые продукты
      </h2>
      <div className="products-list">
        {PRODUCTS.map(({ id, ...rest }) => (
          <ProductsItem key={id} {...rest} />
        ))}
      </div>
    </div>
  </section>
);

export default Products;
