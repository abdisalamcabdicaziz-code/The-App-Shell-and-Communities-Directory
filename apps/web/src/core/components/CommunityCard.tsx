import { Link } from 'react-router-dom';

export interface Community {
  id: string;
  name: string;
  description: string;
  category?: string;
  memberCount?: number;
}

interface CommunityCardProps {
  community: Community;
}

export function CommunityCard({ community }: CommunityCardProps) {
  return (
    <article className="community-card">
      <h3>
        <Link to={`/communities/${community.id}`}>{community.name}</Link>
      </h3>
      {community.category && <span className="community-category">{community.category}</span>}
      <p>{community.description}</p>
      {typeof community.memberCount === 'number' && (
        <small>{community.memberCount} members</small>
      )}
    </article>
  );
}
