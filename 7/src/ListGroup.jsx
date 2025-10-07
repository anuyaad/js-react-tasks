import React from 'react';

// BEGIN (write your solution here)
export default class ListGroup extends React.Component {
  render() {
    const { children } = this.props;

    const items = React.Children.map(children, (child) => {
      if (child) {
        
        return (
          <li key={child.key} className="list-group-item">
            {child}
          </li>
        );
      }
      return null;
    });

    if (!items || items.length === 0) {
        return null;
    }

    return (
      <ul className="list-group">
        {items}
      </ul>
    );
  }
}
// END
