// libraries
import type { FC } from 'react';
import { useParams } from 'react-router-dom';

type IndividualsTypeProps = {};

const IndividualsType: FC<IndividualsTypeProps> = () => {
  const { individualsType } = useParams<{ individualsType: string }>();

  return (
    <h2>
      Продукт для
      {' '}
      {individualsType}
    </h2>
  );
};

export default IndividualsType;
