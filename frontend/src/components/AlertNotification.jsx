function AlertNotification({ alert, onDismiss }) {
  const { fire } = alert;
  
  return (
    <div className="alert-notification">
      <h3>🔥 Wildfire Alert!</h3>
      <p><strong>Distance:</strong> {fire.distance.toFixed(1)} km away</p>
      <p><strong>Confidence:</strong> {fire.confidence}</p>
      <p><strong>Detected:</strong> {fire.date} at {fire.time}</p>
      <p><strong>Location:</strong> {fire.latitude.toFixed(4)}, {fire.longitude.toFixed(4)}</p>
      <button onClick={onDismiss}>Dismiss</button>
    </div>
  );
}

export default AlertNotification;

