export const LoadingState = ({ label = 'Loading...' }: { label?: string }) => (
  <div className="card animate-pulse text-slate-400">{label}</div>
);
