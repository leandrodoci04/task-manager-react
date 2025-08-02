import { Button } from '@/components/ui/button.tsx';
import { Link } from 'react-router';

const LandingPage = () => {
  return <div>
    Landing Page
    <Button>
      <Link to="/auth/login">Sign in</Link>
    </Button>
  </div>;
};
export default LandingPage;
