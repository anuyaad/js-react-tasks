import React from 'react';

// BEGIN (write your solution here)
export default class Item extends React.Component {
  handleClick = (e) => {
    e.preventDefault();
    const { task, onToggle } = this.props;
    onToggle(task);
  };

  render() {
    const { task } = this.props;
    const content = (
      <a href="#" className="todo-task" onClick={this.handleClick}>
        {task.text}
      </a>
    );

    return (
      <div className="row">
        <div className="col-1">{task.id}</div>
        <div className="col">
          {task.state === 'finished' ? <s>{content}</s> : content}
        </div>
      </div>
    );
  }
}
// END
