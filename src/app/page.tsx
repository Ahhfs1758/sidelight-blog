import { CoverHero } from "@/components/CoverHero";
import { HomeBody } from "@/components/HomeBody";
import { getAllPosts, getLeadPost, getPostsByColumn, getPostsByTopic } from "@/lib/posts";
import { COLUMNS, TOPICS } from "@/lib/site";

export default function HomePage() {
  const posts = getAllPosts();
  const lead = getLeadPost();
  const issuePosts = [lead, ...posts.filter((p) => p.slug !== lead.slug)].slice(0, 7);
  const columnCounts = Object.fromEntries(COLUMNS.map((c) => [c.id, getPostsByColumn(c.id).length]));
  const topicPosts = Object.fromEntries(TOPICS.map((t) => [t.id, getPostsByTopic(t.id)]));

  return (
    <>
      <CoverHero leadSlug={lead.slug} totalPosts={posts.length} />
      <HomeBody
        posts={posts}
        lead={lead}
        issuePosts={issuePosts}
        columnCounts={columnCounts}
        topicPosts={topicPosts}
      />
    </>
  );
}
