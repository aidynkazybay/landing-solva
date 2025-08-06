// libraries
import type { FC } from 'react';
import { useParams } from 'react-router-dom';

type ContributionTypeProps = {};

const ContributionType: FC<ContributionTypeProps> = () => {
  const { contributionType } = useParams<{ contributionType: string }>();

  return (
    <div>
      <h3>
        Вклад
        {' '}
        {contributionType}
      </h3>
    </div>
  );
};

export default ContributionType;
