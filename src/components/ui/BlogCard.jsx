import { Link } from 'react-router-dom';
import { formatPostDate } from '../../utils/blogs';

const BlogCard = ({ post }) => {
  return (
    <Link to={`/blog/${post.slug}`} className="card-brutal card-comic group h-full flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-nb-blue">
      <div className="aspect-video overflow-hidden border-b-[3px] border-nb-black bg-nb-gray">
        <img src={post.banner} alt={post.bannerAlt} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>

      <div className="flex flex-col flex-1 p-6">
        <p className="font-mono text-xs text-nb-muted uppercase tracking-wide mb-3">
          {formatPostDate(post.date)} · {post.readingMinutes} min read
        </p>
        <h3 className="font-display font-bold text-nb-black text-lg leading-snug mb-3 group-hover:underline decoration-nb-yellow decoration-2 underline-offset-4">{post.title}</h3>
        <p className="text-nb-muted text-sm leading-relaxed mb-5 line-clamp-3">{post.description}</p>

        <ul className="flex flex-wrap gap-1.5 mt-auto mb-5">
          {post.topics.map(topic => (
            <li key={topic} className="tag-brutal">
              {topic}
            </li>
          ))}
        </ul>

        <span className="font-mono text-xs font-medium text-nb-black border-t-2 border-nb-gray pt-4">
          Read article <span className="inline-block transition-transform duration-150 group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
};

export default BlogCard;
