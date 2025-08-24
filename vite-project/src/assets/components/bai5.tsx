import React from "react";

interface State {
  productCode: string;
  productName: string;
  price: number;
  quantity: number;
}

class ProductForm extends React.Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      productCode: "",
      productName: "",
      price: 0,
      quantity: 1,
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    this.setState({
      [name]: name === "price" || name === "quantity" ? Number(value) : value,
    } as unknown as Pick<State, keyof State>);
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(this.state);
  };

  render() {
    return (
      <div style={{ width: "300px", margin: "50px auto" }}>
        <h3>Thêm mới sản phẩm</h3>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Mã sản phẩm</label>
            <input
              type="text"
              name="productCode"
              value={this.state.productCode}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Tên sản phẩm</label>
            <input
              type="text"
              name="productName"
              value={this.state.productName}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Giá</label>
            <input
              type="number"
              name="price"
              value={this.state.price}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Số lượng</label>
            <select
              name="quantity"
              value={this.state.quantity}
              onChange={this.handleChange}
            >
              {[1, 5, 10, 20].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>
          <button type="submit">Đăng ký</button>
        </form>
      </div>
    );
  }
}

export default ProductForm;