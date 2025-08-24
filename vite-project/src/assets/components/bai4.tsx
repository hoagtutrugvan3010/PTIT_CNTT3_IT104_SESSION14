import React, { Component } from 'react'
type InitialState = {
    username: string
}
export default class bai4 extends Component<{}, InitialState> {
    constructor(props: {}) {
        super(props)
        this.state = {
            username: "Hoc code de di lam",
        }
    }
    changeState = () => {
        this.setState({
            username: "Hoc code se thanh cong. co len"
        })
    }
  render() {
    return (
      <div>
        <h1>Slogan:"${this.state.username}"</h1>
        <button onClick={this.changeState}>Change state</button>
      </div>
    )
  }
}
