import { Link } from 'react-router-dom';
import SectionHeading from '../common/SectionHeading';
import SlantDivider from '../common/SlantDivider';
import BlogCard from '../ui/BlogCard';
import Carousel from '../ui/Carousel';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import { blogPosts } from '../../utils/blogs';

const Blog = () => {
  const [ref, , hasIntersected] = useIntersectionObserver();

  if (!blogPosts.length) return null;

  return (
    <section id="blog" ref={ref} className="relative py-24 px-6 lg:px-20 bg-nb-gray halftone">
      <SlantDivider position="top" />
      <SlantDivider position="bottom" />
      <div className="max-w-5xl mx-auto">
        <SectionHeading number="04" title="From My Blog" tone="green" />

        <div className={`transition-all duration-700 ${hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Carousel label="Blog posts">
            {blogPosts.map(post => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </Carousel>

          <div className="mt-6 text-center">
            <Link to="/blog" className="btn-brutal">
              View all posts →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
