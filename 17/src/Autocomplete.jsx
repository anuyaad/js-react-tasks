import axios from 'axios';
import React from 'react';

// BEGIN (write your solution here)
export default class Autocomplete extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      searchTerm: '',
      countries: [],
      isFetching: false, 
    };
    this.handleInputChange = this.handleInputChange.bind(this);
  }

  componentDidMount() {
  }

  async componentDidUpdate(prevProps, prevState) {
    if (prevState.searchTerm !== this.state.searchTerm) {
      if (this.state.searchTerm.length > 0 && !this.state.isFetching) {
        this.setState({ isFetching: true });
        try {
          const res = await axios.get("/countries", { params: { term: this.state.searchTerm } });
          this.setState({ countries: res.data, isFetching: false }); 
        } catch (error) {
          console.error("Error fetching countries:", error);
          this.setState({ countries: [], isFetching: false }); 
        }
      } else if (this.state.searchTerm.length === 0) {
        this.setState({ countries: [] });
      }
    }
  }

  handleInputChange(event) {
    this.setState({ searchTerm: event.target.value });
  }

  render() {
    return (
      <div>
        <form>
          <input
            type="text"
            className="form-control"
            placeholder="Enter Country"
            value={this.state.searchTerm}
            onChange={this.handleInputChange}
          />
        </form>
        {this.state.countries.length > 0 && (
          <ul>
            {this.state.countries.map((country) => (
              <li key={country}>{country}</li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}
// END
