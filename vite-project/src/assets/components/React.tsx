import { Component } from 'react'
type InitialState = {
    username: string
}
export default class React extends Component<{}, InitialState> {
    constructor(props: {}) {
        super(props)
        this.state = {
            username: "Rikkei Academy",
        }
    }
    changeState = () => {
        this.setState({
            username: "Rikkei Soft"
        })
    }
    render() {
        return (
            <div>
                <h1>Company: ${this.state.username}</h1>
                <button onClick={this.changeState}>Change State</button>
            </div>
        )
    }
}
