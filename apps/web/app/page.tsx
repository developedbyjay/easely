
import { JSX } from 'react/jsx-dev-runtime';

export default function Home(): JSX.Element {
  const profile = {
    id: '123',
    businessName: 'Acme Reseller',
    domain: 'acme.shop',
    tier: 'reseller'
  };

  return (
    <main>
      <h1 className='bg-red-300 p-3'>Welcome {profile.businessName}</h1>
      <p>Your B2B portal is ready.</p>
    </main>
  );
}