import { MentorService } from "@/features/mentors/mentor.service";
import { DEMO_MENTORS } from "@/constants/demo-mentors";
import { MentorsPageClient } from "@/components/mentor/MentorsPageClient";
import type { MentorCardData } from "@/components/mentor/MentorGridCard";

interface MentorsPageProps {
  searchParams: Promise<{
    subject?: string;
    rating?: string;
    q?: string;
    country?: string;
    sort?: string;
  }>;
}

export const metadata = {
  title: "Find a Mentor | StudyWise",
  description: "Connect with verified student mentors from top global universities.",
};

export default async function MentorsPage({ searchParams }: MentorsPageProps) {
  const { subject, rating, q, country, sort } = await searchParams;

  let dbResults: MentorCardData[] = [];
  try {
    dbResults = await MentorService.search({ take: 200 });
  } catch {
    dbResults = [];
  }

  const mentors = dbResults.length > 0 ? [...dbResults] : [...DEMO_MENTORS];

  return (
    <MentorsPageClient
      initialMentors={mentors}
      initialFilters={{
        subject,
        rating,
        q,
        country,
        sort,
      }}
    />
  );
}
