import React, { createRef } from "react";

interface State {
  name: string;
  email: string;
  password: string;
  phone: string;
  message: string;
}

class RegisterForm extends React.Component<{}, State> {
  nameRef = createRef<HTMLInputElement>();

  constructor(props: {}) {
    super(props);
    this.state = {
      name: "",
      email: "",
      password: "",
      phone: "",
      message: "",
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({ [name]: value } as Pick<State, keyof State>);
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { name, email, password, phone } = this.state;

    if (!name || !email || !password) {
      this.setState({ message: "Tên sinh viên, Email và Mật khẩu không được để trống" });
      return;
    }

    const accounts = JSON.parse(localStorage.getItem("accounts") || "[]");

    if (accounts.some((acc: any) => acc.email === email)) {
      this.setState({ message: "Email không được phép trùng" });
      return;
    }

    const newAccount = { name, email, password, phone };
    accounts.push(newAccount);
    localStorage.setItem("accounts", JSON.stringify(accounts));

    this.setState({
      name: "",
      email: "",
      password: "",
      phone: "",
      message: "Đăng ký tài khoản thành công",
    });

    this.nameRef.current?.focus();
  };

  render() {
    return (
      <div style={{ width: "300px", margin: "50px auto" }}>
        <h3>Đăng ký tài khoản</h3>
        <form onSubmit={this.handleSubmit}>
          <input
            ref={this.nameRef}
            type="text"
            name="name"
            placeholder="Tên sinh viên"
            value={this.state.name}
            onChange={this.handleChange}
          />
          <br /><br />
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
          <input
            type="text"
            name="phone"
            placeholder="Số điện thoại"
            value={this.state.phone}
            onChange={this.handleChange}
          />
          <br /><br />
          <button type="submit">Đăng ký</button>
        </form>

        {this.state.message && (
          <p style={{ marginTop: "15px", color: this.state.message.includes("thành công") ? "green" : "red" }}>
            {this.state.message}
          </p>
        )}

        <p style={{ marginTop: "20px", fontStyle: "italic" }}>Form đăng ký tài khoản</p>
      </div>
    );
  }
}

export default RegisterForm;