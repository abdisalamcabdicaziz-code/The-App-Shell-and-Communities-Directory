import { Link, useParams } from 'react-router-dom';
import { Community } from '../components/CommunityCard';

const SAMPLE_COMMUNITIES: Community[] = [
  {
    id: 'tech-builders',
    name: 'Tech Builders',
    description: 'Developers, designers, and engineers sharing open-source projects and tips.',
    category: 'Technology',
    memberCount: 240,
  },
  {
    id: 'product-designers',
    name: 'Product Designers',
    description: 'UI/UX critiques, design systems, and user research discussions.',
    category: 'Design',
    memberCount: 145,
  },
  {
    id: 'startup-founders',
    name: 'Startup Founders',
    description: 'Early-stage founders trading notes on product launches, growth, and ops.',
    category: 'Business',
    memberCount: 190,
  },
];

interface CommunityPageProps {
  communities?: Community[];
}

export function CommunityPage({ communities = SAMPLE_COMMUNITIES }: CommunityPageProps) {
  const { id } = useParams<{ id: string }>();
  const community = communities.find((item) => item.id === id);

  if (!community) {
    return (
      <section className="community-page">
        <h1>Community not found</h1>
        <p>No community exists with ID “{id}”.</p>
        <Link to="/communities">Back to all communities</Link>
      </section>
    );
  }

  return (
    <section className="community-page">
      <Link to="/communities">← Back to Communities</Link>
      <h1>{community.name}</h1>
      {community.category && <p className="community-category">Category: {community.category}</p>}
      <p>{community.description}</p>
      {typeof community.memberCount === 'number' && (
        <p>
          <strong>Members:</strong> {community.memberCount}
        </p>
      )}
    </section>
  );
}
