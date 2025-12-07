import React from "react";

class Timer extends React.Component {
    constructor(props) {
        super(props);
        this.state = {seconds: 0};
    }

    componentDidMount() {
        this.intervalId = setInterval(() => {
            this.setState((previousState) => ({seconds: previousState.seconds + 1}));
        }, 1000);
    }

    componentDidUpdate(previousProps, previousState) {
        // Called after every update
        console.log(previousState);
        console.log(previousProps);
        console.log("Second changed!");
    }

    componentWillUnmount() {
        // Do Something
        clearInterval(this.intervalId);
    }

    render() {
        return <p>Seconds: {this.state.seconds}</p>
    }
}

export default Timer;