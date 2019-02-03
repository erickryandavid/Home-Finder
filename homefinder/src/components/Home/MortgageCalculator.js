import React from 'react';
import PropTypes from 'prop-types';
import { Dropdown, Input, List } from 'semantic-ui-react';

import styles from './styles.module.scss';

const loanTermOptions = [
  { value: 30, text: '30-year Fixed' },
  { value: 20, text: '20-year Fixed' },
  { value: 15, text: '15-year Fixed' },
  { value: 10, text: '10-year Fixed' },
];

class MortgageCalculator extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      price: props.price,
      downpayment: 0,
      downpaymentPercentage: props.downpaymentPercentage,
      interestRate: props.interestRate,
      loanTerm: props.loanTerm,
    };
  }

  componentDidMount() {
    const { price, downpaymentPercentage } = this.state;
    this.setState({ downpayment: price * downpaymentPercentage * 0.01 });
  }

  calculateMonthlyDownpayment = () => {
    const { price, downpayment } = this.state;
    if (downpayment >= price) return null;

    return parseFloat(downpayment / 12).toLocaleString('en', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  calculateMonthlyMortgage = () => {
    const { price, downpayment, interestRate, loanTerm } = this.state;
    if (downpayment >= price) return null;

    const loanAmount = price - downpayment;
    const monthlyRate = interestRate * 0.01 / 12;
    const factor = (monthlyRate + 1) ** (loanTerm * 12);
    const numerator = monthlyRate * factor;
    const denominator = factor - 1;
    const quotient = numerator / denominator;
    const payment = loanAmount * quotient;
    return payment.toLocaleString('en', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  handleChange = (e, data) => {
    const { name, value } = data;
    this.setState({ [name]: value }, () => {
      if (name === 'downpaymentPercentage') {
        this.setState({ downpayment: this.state.price * value * 0.01 });
      } else if (name === 'downpayment') {
        const newDownpaymentPercentage = value / this.state.price * 100;
        this.setState({ downpaymentPercentage: newDownpaymentPercentage.toFixed(1) });
      }
    });
  };

  render() {
    const { downpayment, downpaymentPercentage, interestRate, loanTerm } = this.state;
    const monthlyDownpayment = this.calculateMonthlyDownpayment();
    const monthlyMortgage = this.calculateMonthlyMortgage();
    return (
      <div className={styles.paymentCalculator}>
        <p className={styles.header}><strong>Payment Calculator</strong></p>
        <List horizontal>
          <List.Item>
            <p>Down Payment</p>
            <Input
              type="number"
              label={{ basic: true, content: 'PHP' }}
              name="downpayment"
              value={downpayment}
              onChange={this.handleChange}
            />
            <Input
              className={styles.downpaymentPercentage}
              type="number"
              label={{ basic: true, content: '%' }}
              labelPosition="right"
              name="downpaymentPercentage"
              value={downpaymentPercentage}
              onChange={this.handleChange}
            />
          </List.Item>
          <List.Item>
            <p>Interest Rate</p>
            <Input
              type="number"
              label={{ basic: true, content: '%' }}
              labelPosition="right"
              name="interestRate"
              value={interestRate}
              onChange={this.handleChange}
            />
          </List.Item>
          <List.Item>
            <p>Loan Term</p>
            <Dropdown
              selection
              name="loanTerm"
              options={loanTermOptions}
              value={loanTerm}
              onChange={this.handleChange}
            />
          </List.Item>
        </List>
        <div className={styles.summary}>
          <p className={styles.summaryHeader}>Summary:</p>
          <p>{`Monthly Down Payment: PHP ${monthlyDownpayment} (for 12 months)`}</p>
          <p>{`Monthly Mortgage: PHP ${monthlyMortgage} (not incl. taxes and fees)`}</p>
        </div>
      </div>
    );
  }
}

MortgageCalculator.propTypes = {
  price: PropTypes.number.isRequired,
  downpaymentPercentage: PropTypes.number,
  interestRate: PropTypes.number,
  loanTerm: PropTypes.number,
};

MortgageCalculator.defaultProps = {
  downpaymentPercentage: 10,
  interestRate: 6,
  loanTerm: 30,
};

export default MortgageCalculator;
