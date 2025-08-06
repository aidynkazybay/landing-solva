// libraries
import type { FC } from 'react';
import { useParams } from 'react-router-dom';

type BusinessTypeProps = {};

const BusinessType: FC<BusinessTypeProps> = () => {
  const { businessType } = useParams<{ businessType: string }>();

  return (
    <h2>
      Продукт для
      {' '}
      {businessType}
    </h2>
  );
};

export default BusinessType;
