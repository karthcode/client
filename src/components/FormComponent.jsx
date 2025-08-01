import axios from 'axios';
import { useState } from 'react';

const FormComponent = () => {
  const [formData, setFormData] = useState({
    name: '',
    headline: '',
    about: ''
  });

  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/optimize', formData);
      setResult(res.data.output); // change to `.result` if using direct controller
    } catch (err) {
      console.error(err);
      setResult('❌ Something went wrong.');
    }
    setLoading(false);
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input name="name" placeholder="Name" onChange={handleChange} className="p-2 border" />
        <input name="headline" placeholder="Current Headline" onChange={handleChange} className="p-2 border" />
        <textarea name="about" placeholder="About you" onChange={handleChange} className="p-2 border" />

        <button type="submit" className="bg-blue-600 text-white p-2 rounded">
          {loading ? 'Optimizing...' : 'Optimize'}
        </button>
      </form>

      {result && (
        <div className="mt-6 whitespace-pre-wrap border p-4 rounded bg-gray-100">
          <h3 className="font-bold mb-2">🚀 Optimized Result:</h3>
          {result}
        </div>
      )}
    </div>
  );
};

export default FormComponent;
