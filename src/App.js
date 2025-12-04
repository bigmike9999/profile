import React from 'react';
import './App.css';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: 'John Doe',
        bio: 'Passionate web developer who loves building delightful user experiences.',
        imgSrc: 'https://via.placeholder.com/150',
        profession: 'Software Engineer'
      },
      shows: false,
      elapsed: 0
    };

    this.toggleShow = this.toggleShow.bind(this);
  }

  componentDidMount() {
    this.mountTime = Date.now();
    this.timerID = setInterval(() => {
      const elapsedSeconds = Math.floor((Date.now() - this.mountTime) / 1000);
      this.setState({ elapsed: elapsedSeconds });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timerID);
  }

  toggleShow() {
    this.setState((prevState) => ({ shows: !prevState.shows }));
  }

  render() {
    const { Person, shows, elapsed } = this.state;

    return (
      <div className="App">
        <h1>Person Profile</h1>
        <button onClick={this.toggleShow}>{shows ? 'Hide' : 'Show'} Profile</button>
        <p>Time since mounted: {elapsed} second{elapsed === 1 ? '' : 's'}</p>

        {shows && (
          <div className="profile">
            <img src={Person.imgSrc} alt={Person.fullName} />
            <h2>{Person.fullName}</h2>
            <p><strong>Profession:</strong> {Person.profession}</p>
            <p>{Person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;
