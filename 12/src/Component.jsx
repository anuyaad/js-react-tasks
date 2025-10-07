import get from 'lodash/get';
import uniqueId from 'lodash/uniqueId';
import React from 'react';

// BEGIN (write your solution here)
export default class Component extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      log: [],
    };
  }

  handlePlus = () => {
    this.setState((prevState) => {
      const lastValue = get(prevState.log, [0], 0);
      return {
        log: [lastValue + 1, ...prevState.log],
      };
    });
  };

  handleMinus = () => {
    this.setState((prevState) => {
      const lastValue = get(prevState.log, [0], 0);
      return {
        log: [lastValue - 1, ...prevState.log],
      };
    });
  };

  handleRemove = (index) => {
    this.setState((prevState) => {
      const newLog = [...prevState.log];
      newLog.splice(index, 1);
      return {
        log: newLog,
      };
    });
  };

  render() {
    const { log } = this.state;

    return (
      <div>
        <div className="btn-group font-monospace" role="group">
          <button type="button" className="btn btn-outline-success" onClick={this.handlePlus}>
            +
          </button>
          <button type="button" className="btn btn-outline-danger" onClick={this.handleMinus}>
            -
          </button>
        </div>
        {log.length > 0 && (
          <div className="list-group">
            {log.map((value, index) => (
              <button
                key={uniqueId()}
                type="button"
                className="list-group-item list-group-item-action"
                onClick={() => this.handleRemove(index)}
              >
                {value}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }
}
// END
