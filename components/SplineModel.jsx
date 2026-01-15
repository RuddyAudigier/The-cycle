import React from 'react';

const SplineModel = ({ className, style }) => {
  return (
    <div className={className} style={{ width: '100%', height: '100%', ...style }}>
      { }
      <iframe
        src="https://my.spline.design/genkubgreetingrobot-2zbs0mI0eNYVWboGQAG3NAdO/"
        frameBorder="0"
        width="100%"
        height="100%"
        title="Spline 3D Model"
        style={{ border: 'none', pointerEvents: 'auto' }}
      ></iframe>
    </div>
  );
};

export default SplineModel;
