import React from 'react';
import cn from 'classnames';

// BEGIN (write your solution here)
export default class Collapse extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isOpen: props.opened === undefined ? true : props.opened, 
    };
  }

  handleClick = () => {
    this.setState((prevState) => ({
      isOpen: !prevState.isOpen,
    }));
  };

  render() {
    const { text } = this.props;
    const { isOpen } = this.state;

    const collapseClasses = cn('collapse', { show: isOpen });
    const ariaExpanded = isOpen ? 'true' : 'false';

    return (
      <div>
        <p>
          <a
            className="btn btn-primary"
            data-bs-toggle="collapse"
            href="#"
            role="button"
            aria-expanded={ariaExpanded}
            onClick={this.handleClick} 
          >
            Link with href
          </a>
        </p>
        <div className={collapseClasses}>
          <div className="card card-body">{text}</div>
        </div>
      </div>
    );
  }
}
// END
