import {
  ArsenalSection,
  DashboardContainer,
  HeroSection,
  ProofOfBuildSection,
} from '@/features/dashboard';

const HomePage = () => {
  return (
    <DashboardContainer>
      <HeroSection />
      <ArsenalSection />
      <ProofOfBuildSection />
    </DashboardContainer>
  );
};

export default HomePage;
