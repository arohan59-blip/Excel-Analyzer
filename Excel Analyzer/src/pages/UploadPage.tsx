import React from 'react';
import Layout from '../components/Layout/Layout';
import FileUpload from '../components/Upload/FileUpload';

const UploadPage: React.FC = () => {
  return (
    <Layout>
      <FileUpload />
    </Layout>
  );
};

export default UploadPage;