import { Link, useLocation } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import ComicNotFound from '../components/common/ComicNotFound';

const NotFoundPage = () => {
  const { pathname } = useLocation();

  return (
    <Layout>
      <ComicNotFound title="Nothing here." message={`There's no page at ${pathname}`}>
        <Link to="/" className="btn-brutal">
          Back home
        </Link>
        <Link to="/#blog" className="btn-brutal-outline bg-white">
          Read the blog
        </Link>
      </ComicNotFound>
    </Layout>
  );
};

export default NotFoundPage;
