import Input from "../../components/Input";
import "./Price.css";

const Price = ({ handleChange }) => {
  return (
    <div className="ml">
      <h2 className="sidebar-title price-title">Price</h2>

      <label className="sidebar-label-container">
        <input onChange={handleChange} type="radio" value="" name="test2" />
        <span className="checkmark"></span>All
      </label>

      <label className="sidebar-label-container">
        <input onChange={handleChange} type="radio" value="0-100" name="test2" />
        <span className="checkmark"></span>$0 - $100
      </label>

      <label className="sidebar-label-container">
        <input onChange={handleChange} type="radio" value="100-200" name="test2" />
        <span className="checkmark"></span>$100 - $200
      </label>

      <label className="sidebar-label-container">
        <input onChange={handleChange} type="radio" value="200-300" name="test2" />
        <span className="checkmark"></span>$200 - $300
      </label>

      <label className="sidebar-label-container">
        <input onChange={handleChange} type="radio" value="300-400" name="test2" />
        <span className="checkmark"></span>$300 - $400
      </label>

      <label className="sidebar-label-container">
        <input onChange={handleChange} type="radio" value="400+" name="test2" />
        <span className="checkmark"></span>Over $400
      </label>
    </div>
  );
};

export default Price;
