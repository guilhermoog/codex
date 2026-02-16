import { logout } from '@/app/actions/auth';

export const LogoutButton = () => (
  <form action={logout}>
    <button className="btn-secondary">Logout</button>
  </form>
);
