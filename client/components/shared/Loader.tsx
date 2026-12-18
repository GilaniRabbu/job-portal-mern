const Loader = () => {
  return (
    <div
      className="flex flex-col items-center justify-center space-y-6 bg-white"
      role="status"
      aria-live="polite"
    >
      <div className="loading-wave" aria-hidden="true">
        <div className="loading-bar"></div>
        <div className="loading-bar"></div>
        <div className="loading-bar"></div>
        <div className="loading-bar"></div>
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
};

export default Loader;
