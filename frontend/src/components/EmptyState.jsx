const EmptyState = ({ icon = '📭', title = 'No data yet', description = '' }) => (
  <div className="empty-state">
    <div className="icon">{icon}</div>
    <h3 className="text-lg font-medium text-slate-400 mb-2">{title}</h3>
    {description && <p className="text-sm text-slate-500">{description}</p>}
  </div>
);

export default EmptyState;
