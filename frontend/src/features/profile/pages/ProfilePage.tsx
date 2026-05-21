import { PageWrapper } from '../../../components/layout/PageWrapper';
import { ProfileHeader } from '../components/ProfileHeader';
import { RecentActivity } from '../components/RecentActivity';
import { StatCards } from '../components/StatCards';

export const ProfilePage = () => {
  return (
    <PageWrapper>
      <div className="w-full pt-4 max-w-4xl mx-auto flex flex-col gap-xl">
        <section>
          <ProfileHeader />
        </section>

        <section>
          <h2 className="font-title-sm text-title-sm text-on-surface mb-md">Resumen de Actividad</h2>
          <StatCards />
        </section>

        <section>
          <h2 className="font-title-sm text-title-sm text-on-surface mb-md">Actividad Reciente</h2>
          <RecentActivity />
        </section>
      </div>
    </PageWrapper>
  );
};
