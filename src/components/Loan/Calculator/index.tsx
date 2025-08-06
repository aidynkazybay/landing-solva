// libraries
import { type FC, useEffect, useState } from 'react';
// components
import Button from 'components/shared/Button';
import RangeSlider from 'components/shared/RangeSlider';

type LoanCalculatorProps = {
  modifier: number;
};

const LoanCalculator: FC<LoanCalculatorProps> = ({ modifier }) => {
  const [sum, setSum] = useState<number>(1_200_000);
  const [term, setTerm] = useState<number>(36);
  const [result, setResult] = useState<number>(0);

  useEffect(() => {
    const resultTimer = setTimeout(() => {
      setResult((sum / term) * modifier);
    }, 300);

    return () => {
      clearTimeout(resultTimer);
    };
  }, [
    sum,
    term,
    modifier,
  ]);

  return (
    <div className="calculator">
      <div className="calculator-inner">
        <div className="calculator-sliders">
          <RangeSlider
            className="calculator-slider"
            maxValue={4_000_000}
            maxValueText="до 4 млн"
            minValue={200_000}
            minValueText="от 200 тыс"
            onChange={(value: number) => setSum(value)}
            step={100_000}
            title="Сумма микрокредита"
            value={sum}
            valueText={`${sum.toLocaleString()} ₸`}
          />
          <RangeSlider
            className="calculator-slider"
            maxValue={36}
            maxValueText="до 3 лет"
            minValue={6}
            minValueText="от 6 месяцев"
            onChange={(value: number) => setTerm(value)}
            step={1}
            title="Срок микрокредитования"
            value={term}
            valueText={`${term} мес`}
          />
        </div>
        <div className="calculator-result">
          <h6 className="calculator-result-title">
            Ежемесячный платёж
          </h6>
          <span className="calculator-result-value">
            {Math.ceil(result).toLocaleString()}
            ₸
          </span>
          <Button className="calculator-result-button">
            Получить деньги
          </Button>
        </div>
      </div>
      <p className="calculator-disclaimer">
        Расчет калькулятора произведен по ставкам, действующим при условии
        оформления
        финансовой защиты к микрокредиту. Не является публичной офертой.
      </p>
    </div>
  );
};

export default LoanCalculator;
