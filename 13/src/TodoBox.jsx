import { uniqueId } from 'lodash';
import React from 'react';
import Item from './Item.jsx';

// BEGIN (write your solution here)
export default class TodoBox extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      tasks: [],
      inputValue: '',
    };
  }

  handleInputChange = (event) => {
    this.setState({ inputValue: event.target.value });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    const { inputValue, tasks } = this.state;
    if (inputValue.trim() === '') {
      return;
    }
    const newTask = {
      id: uniqueId(),
      text: inputValue,
    };
    this.setState({
      tasks: [...tasks, newTask],
      inputValue: '',
    });
  };

  handleRemove = (id) => {
    this.setState((prevState) => ({
      tasks: prevState.tasks.filter((task) => task.id !== id),
    }));
  };

  render() {
    const { tasks, inputValue } = this.state;

    return (
      <div>
        <div className="mb-3">
          <form className="d-flex" onSubmit={this.handleSubmit}>
            <div className="me-3">
              <input
                type="text"
                value={inputValue}
                required
                className="form-control"
                placeholder="I am going..."
                onChange={this.handleInputChange}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              add
            </button>
          </form>
        </div>
        {tasks.map((task) => (
          <Item key={task.id} task={task.text} onRemove={() => this.handleRemove(task.id)} id={task.id} />
        ))}
      </div>
    );
  }
}
// END
