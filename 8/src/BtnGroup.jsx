import cn from 'classnames';
import React from 'react';

// BEGIN (write your solution here)
export default class BtnGroup extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      activeButton: null, 
    };
  }

  handleButtonClick = (side) => {
    this.setState({ activeButton: side });
  };

  render() {
    const leftClasses = cn('btn', 'btn-secondary', 'left', {
      active: this.state.activeButton === 'left',
    });

    const rightClasses = cn('btn', 'btn-secondary', 'right', {
      active: this.state.activeButton === 'right',
    });

    return (
      <div className="btn-group" role="group">
        <button
          type="button"
          className={leftClasses}
          onClick={() => this.handleButtonClick('left')}
        >
          Left
        </button>
        <button
          type="button"
          className={rightClasses}
          onClick={() => this.handleButtonClick('right')}
        >
          Right
        </button>
      </div>
    );
  }
}
// END
