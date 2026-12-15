import { FormEvent, useMemo, useState } from 'react';
import { Community, CommunityCard } from '../components/CommunityCard';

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

interface CommunitiesPageProps {
  communities?: Community[];
}

export function CommunitiesPage({ communities = SAMPLE_COMMUNITIES }: CommunitiesPageProps) {
  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState('');

  const filteredCommunities = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return communities;

    return communities.filter(
      (item) =>
        item.name.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized) ||
        (item.category && item.category.toLowerCase().includes(normalized)),
    );
  }, [communities, query]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuery(searchInput);
  }

  return (
    <section className="communities-page">
      <h1>Communities</h1>

      <form onSubmit={handleSubmit} className="search-form" role="search">
        <label htmlFor="community-search">Search communities</label>
        <input
          id="community-search"
          type="search"
          value={searchInput}
          onChange={(e) => {
            setSearchInput(e.target.value);
            setQuery(e.target.value);
          }}
          placeholder="Search by name, category, or topic..."
        />
        <button type="submit">Search</button>
      </form>

      {filteredCommunities.length === 0 ? (
        <p>No communities found matching “{query}”.</p>
      ) : (
        <div className="communities-grid">
          {filteredCommunities.map((community) => (
            <CommunityCard key={community.id} community={community} />
          ))}
        </div>
      )}
    </section>
  );
}
