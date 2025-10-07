import React from 'react';
import cn from 'classnames';

// BEGIN (write your solution here)
import { uniqueId } from 'lodash'; 

export default class Carousel extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      currentIndex: 0,
    };
  }

  handleNext = () => {
    const { images } = this.props;
    if (!images || images.length === 0) {
      return;
    }
    this.setState((prevState) => ({
      currentIndex: (prevState.currentIndex + 1) % images.length,
    }));
  };

  handlePrev = () => {
    const { images } = this.props;
    if (!images || images.length === 0) {
      return;
    }
    this.setState((prevState) => ({
      currentIndex: (prevState.currentIndex - 1 + images.length) % images.length,
    }));
  };

  render() {
    const { images } = this.props;
    const { currentIndex } = this.state;

    if (!images || images.length === 0) {
      return null;
    }

    return (
      <div id="carousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          {images.map((imageUrl, index) => {
            const isActive = index === currentIndex;
            return (
              <div key={uniqueId()} className={cn('carousel-item', { active: isActive })}>
                <img alt="" className="d-block w-100" src={imageUrl} />
              </div>
            );
          })}
        </div>
        <button
          className="carousel-control-prev"
          data-bs-target="#carousel"
          type="button"
          data-bs-slide="prev"
          onClick={this.handlePrev}
          disabled={images.length <= 1}
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          data-bs-target="#carousel"
          type="button"
          data-bs-slide="next"
          onClick={this.handleNext}
          disabled={images.length <= 1}
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    );
  }
}

// END
