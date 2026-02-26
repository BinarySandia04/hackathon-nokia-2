// This route now lives inside the (tabs) group as /checking.
// Kept as a redirect for any deep-links using the old path.
import { Redirect } from 'expo-router';

export default function VerifyingRedirect() {
  return <Redirect href="/checking" />;
}