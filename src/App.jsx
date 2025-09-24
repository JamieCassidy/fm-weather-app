import React from 'react';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = this.getInitialState();
  }

  getInitialState = () => {
    return {
      fruit: ["apple", "orange", "pear"]
    }
  }

  render() {
    return (
      <h1 className="text-preset--2">How's the sky looking today?</h1>
    )
  }
}

export default App
