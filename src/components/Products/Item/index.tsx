// libraries
import type { FC } from 'react';
import Button from 'components/shared/Button';

type ProductsItemProps = {
  title: string;
  text: string;
  highlight?: string;
  isCard?: boolean;
};

const ProductsItem: FC<ProductsItemProps> = ({
  title,
  text,
  highlight,
  isCard,
}) => (
  <div className="products-item">
    <article className="product-card">
      <h4 className="product-card-title">
        {title}
      </h4>
      <div className="product-card-content">
        <div className="product-card-text-block">
          <p className="product-card-text">
            {highlight && <span>{highlight}</span>}
            {' '}
            {text}
          </p>
          <Button className="product-card-btn">
            Получить
            {' '}
            {isCard ? 'карту' : 'деньги'}
          </Button>
        </div>
        <div className="product-card-img" />
      </div>
    </article>
  </div>
);

export default ProductsItem;
