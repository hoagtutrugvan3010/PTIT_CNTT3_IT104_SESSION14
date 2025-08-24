import { Component } from 'react'
type InitialState = {
    email: string
    password: string
}
export default class Form extends Component<{}, InitialState> {
    constructor(props: {}) {
        super(props)
        this.state = {
            email: "",
            password: ""
        }
    }
    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(`thong tin ng dung nhap:Email:${this.state.email}`)
    }
    handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ email: e.target.value })
    }
    handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        console.log("gia tri ng dung nhap:", e.target.value)
        this.setState({ password: e.target.value })
    }
    render() {
        return (
            <div>
                <form action="" onSubmit={this.handleSubmit}>
                    <h1>Form dang nhap</h1>
                    <label htmlFor="">Email</label>
                    <input
                        type="text"
                        onChange={this.handleChangeEmail}
                    /> <br />
                    <label htmlFor="">Password</label>
                    <input
                        type="text"
                        onChange={this.handleChangePassword}
                    /> <br />
                    <button>Login</button>
                </form>
            </div>
        )
    }
}
