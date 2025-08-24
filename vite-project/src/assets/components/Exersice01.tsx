import React, { Component } from 'react'
type InitialState = {
    username: string
}
export default class Exersice01 extends Component<{}, InitialState> {
    constructor(props: {}) {
        super(props)
        this.state = {
            username: "thieu tong",
        }
    }
  render() {
    return (
      <div>
        <h1>Xin chao, {this.state.username}</h1>
      </div>
    )
  }
}
