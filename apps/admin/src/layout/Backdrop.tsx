import React from 'react'

const Backdrop: React.FC = () => {
  return (
    <div className="fixed inset-0 z-30 bg-black/40 hidden" />
  );
};

export default Backdrop;
