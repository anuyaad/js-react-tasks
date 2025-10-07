import axios from 'axios';
import React from 'react';
import update from 'immutability-helper';
import Item from './Item.jsx';
import routes from './routes.js';

// BEGIN (write your solution here)
export default class TodoBox extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      tasks: [],
      text: '',
    };
  }

  async componentDidMount() {
    // Загружаем список задач при монтировании
    const response = await axios.get(routes.tasksPath());
    this.setState({ tasks: response.data });
  }

  handleChange = (e) => {
    this.setState({ text: e.target.value });
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    const { text } = this.state;
    if (text.trim() === '') return;

    const response = await axios.post(routes.tasksPath(), { text });
    const newTask = response.data;

    // Добавляем новую задачу в начало массива (новая сверху)
    const newTasks = update(this.state.tasks, { $unshift: [newTask] });
    this.setState({ tasks: newTasks, text: '' });
  };

  handleToggle = async (task) => {
    const path =
      task.state === 'active'
        ? routes.finishTaskPath(task.id)
        : routes.activateTaskPath(task.id);

    const response = await axios.patch(path);
    const updatedTask = response.data;

    // Находим индекс изменённой задачи
    const index = this.state.tasks.findIndex((t) => t.id === task.id);

    // Обновляем задачу в массиве
    const newTasks = update(this.state.tasks, {
      [index]: { $set: updatedTask },
    });

    this.setState({ tasks: newTasks });
  };

  render() {
    const { tasks, text } = this.state;

    // Разделяем активные и завершённые задачи
    const activeTasks = tasks.filter((t) => t.state === 'active');
    const finishedTasks = tasks.filter((t) => t.state === 'finished');

    return (
      <div>
        <div className="mb-3">
          <form className="todo-form mx-3" onSubmit={this.handleSubmit}>
            <div className="d-flex col-md-3">
              <input
                type="text"
                value={text}
                onChange={this.handleChange}
                required
                className="form-control me-3"
                placeholder="I am going..."
              />
              <button type="submit" className="btn btn-primary">
                add
              </button>
            </div>
          </form>
        </div>

        {activeTasks.length > 0 && (
          <div className="todo-active-tasks">
            {activeTasks.map((task) => (
              <Item key={task.id} task={task} onToggle={this.handleToggle} />
            ))}
          </div>
        )}

        {finishedTasks.length > 0 && (
          <div className="todo-finished-tasks">
            {finishedTasks.map((task) => (
              <Item key={task.id} task={task} onToggle={this.handleToggle} />
            ))}
          </div>
        )}
      </div>
    );
  }
}

// END
