import React from "react";

interface State {
  email: string;
  password: string;
  message: string;
}

class LoginForm extends React.Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      email: "",
      password: "",
      message: "",
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({ [name]: value } as Pick<State, keyof State>);
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { email, password } = this.state;

    if (!email || !password) {
      this.setState({ message: "Email và Mật khẩu không được để trống" });
      return;
    }

    const accounts = JSON.parse(localStorage.getItem("accounts") || "[]");

    const found = accounts.find(
      (acc: any) => acc.email === email && acc.password === password
    );

    if (found) {
      this.setState({ message: "Đăng nhập thành công" });
    } else {
      this.setState({ message: "Đăng nhập thất bại" });
    }
  };

  render() {
    return (
      <div style={{ width: "300px", margin: "50px auto" }}>
        <h3>Đăng nhập tài khoản</h3>
        <form onSubmit={this.handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={this.state.email}
            onChange={this.handleChange}
          />
          <br /><br />
          <input
            type="password"
            name="password"
            placeholder="Mật khẩu"
            value={this.state.password}
            onChange={this.handleChange}
          />
          <br /><br />
          <button type="submit">Đăng nhập</button>
        </form>

        {this.state.message && (
          <p style={{ marginTop: "15px", color: this.state.message.includes("thành công") ? "green" : "red" }}>
            {this.state.message}
          </p>
        )}

        <p style={{ marginTop: "20px", fontStyle: "italic" }}>Form đăng nhập tài khoản</p>
      </div>
    );
  }
}

export default LoginForm;