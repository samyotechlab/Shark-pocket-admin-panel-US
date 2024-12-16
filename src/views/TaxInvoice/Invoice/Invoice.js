import { useParams } from 'react-router';

import { useEffect, React, useState } from 'react';
import { getApi } from 'service/api';
const reactBaseUrl = process.env.REACT_APP_BACKEND_URL;
console.log('reactBaseUrl', reactBaseUrl);

function Invoice() {
  const [fileSrc, setFileSrc] = useState('');
  const { id } = useParams();
  console.log('id', id);
  const invoiceData = async () => {
    try {
      const response = await getApi(`taxInvoiceById/${id}`);
      console.log('response', response.data.data);
      const path = response.data.data.file;

      // const baseUrl = `http://localhost:3001/docs/${path}`;
      const baseUrl = `${reactBaseUrl}docs/${path}`;
      console.log('baseUrl', baseUrl);
      setFileSrc(baseUrl);
    } catch (error) {
      console.log('error', error);
    }
  };

  useEffect(() => {
    invoiceData();
  }, []);

  const cards = {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gap: '1rem',
    padding: '20px',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))'
  };
  return (
    <div>
      <h2 style={{ textAlign: 'center' }}>List of Invoices</h2>
      <div style={cards}>
        <iframe src={fileSrc} width="100%" height="500px" title="Invoice List" />
      </div>
    </div>
  );
}

export default Invoice;
