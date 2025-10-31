import React from 'react';
import Layout from '../components/Layout/Layout';
import ChartGenerator from '../components/Charts/ChartGenerator';

const ChartPage: React.FC = () => {
  return (
    <Layout>
      <ChartGenerator />
    </Layout>
  );
};

export default ChartPage;