import React from "react";

interface State {
  gender: string;
  submittedGender: string;
}

class GenderForm extends React.Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      gender: "",
      submittedGender: "",
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ gender: e.target.value });
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    this.setState({ submittedGender: this.state.gender });
    console.log("Giới tính:", this.state.gender);
  };

  render() {
    return (
      <div style={{ width: "300px", margin: "50px auto" }}>
        <h3>Giới tính:</h3>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>
              <input
                type="radio"
                name="gender"
                value="Nam"
                checked={this.state.gender === "Nam"}
                onChange={this.handleChange}
              />
              Nam
            </label>
          </div>
          <div>
            <label>
              <input
                type="radio"
                name="gender"
                value="Nữ"
                checked={this.state.gender === "Nữ"}
                onChange={this.handleChange}
              />
              Nữ
            </label>
          </div>
          <div>
            <label>
              <input
                type="radio"
                name="gender"
                value="Khác"
                checked={this.state.gender === "Khác"}
                onChange={this.handleChange}
              />
              Khác
            </label>
          </div>
          <button type="submit">Submit</button>
        </form>

        {this.state.submittedGender && (
          <p style={{ marginTop: "20px" }}>
            Giới tính: {this.state.submittedGender}
          </p>
        )}
      </div>
    );
  }
}

export default GenderForm;