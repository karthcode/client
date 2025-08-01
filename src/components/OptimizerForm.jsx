import React, { useState } from 'react';
import axios from 'axios';

const OptimizerForm = ({ setResult }) => {
  const [formData, setFormData] = useState({
    name: '',
    headline: '',
    about: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(process.env.REACT_APP_API_URL, formData);
      setResult(res.data.output);
    } catch (err) {
      alert('Something went wrong.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="headline" placeholder="Current Headline" onChange={handleChange} required />
      <textarea name="about" placeholder="About You" onChange={handleChange} required />
      <button type="submit">Optimize</button>
    </form>
  );
};

export default OptimizerForm;
