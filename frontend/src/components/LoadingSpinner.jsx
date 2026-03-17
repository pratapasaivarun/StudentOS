const LoadingSpinner = ({ text = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-20">
    <div className="spinner mb-4"></div>
    <p className="text-indigo-300/60 text-sm">{text}</p>
  </div>
);

export default LoadingSpinner;
