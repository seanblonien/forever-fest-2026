import {
  CitySkyline,
  Description,
  EventDetails,
  MainTitle,
  QuickActions,
} from './_components';

function HomePage() {
  return (
    <>
      <MainTitle />
      <CitySkyline />

      <EventDetails />
      <Description />
      <QuickActions />
    </>
  );
}
export default HomePage;
