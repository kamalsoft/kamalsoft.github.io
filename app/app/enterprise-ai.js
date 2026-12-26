import TopicPage from '../components/TopicPage';
import topics from '../data/topics.json';

export default function Page() {
  return <TopicPage topic={topics['enterprise-ai']} />;
}
