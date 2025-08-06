// libraries
import { type FC, useId, useState } from 'react';
// components
import { Tab, type TabId, Tabs } from '@blueprintjs/core';
import LoanCalculator from 'components/Loan/Calculator';
import Button from 'components/shared/Button';
// constants
import { BUTTON_VARIANTS } from 'constants/button';
import { CALCULATOR_TABS } from 'constants/tabs';
// types
import type { CalculatorTabType } from 'types/tab';

type LoanProps = {};

const Loan: FC<LoanProps> = () => {
  const TABS_PARENT_ID = useId();

  const [selectedTabId, setSelectedTabId] = useState<TabId>('individuals');

  const modifiers: Record<TabId, number> = {
    individuals: 1,
    business: 1.2,
  };

  return (
    <section className="loan section">
      <div className="loan-inner">
        <h2 className="loan-title">
          Рассчитайте условия на калькуляторе
        </h2>
        <Tabs
          className="loan-tabs"
          id={TABS_PARENT_ID}
          onChange={(id: TabId) => setSelectedTabId(id)}
          selectedTabId={selectedTabId}
        >
          {CALCULATOR_TABS.map((tab: CalculatorTabType) => (
            <Tab key={tab.id} id={tab.id}>
              <Button
                className="loan-tab-button"
                variant={selectedTabId === tab.id
                  ? BUTTON_VARIANTS.SECONDARY
                  : BUTTON_VARIANTS.OUTLINED}
              >
                {tab.text}
              </Button>
            </Tab>
          ))}
        </Tabs>
        <LoanCalculator modifier={modifiers[selectedTabId]} />
      </div>
    </section>
  );
};

export default Loan;
