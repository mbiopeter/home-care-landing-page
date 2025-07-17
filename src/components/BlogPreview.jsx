import ScrollInView from './ScrollView';
import blog from '../assets/blog.jpg'
import { Link } from 'react-router-dom';

const blogPosts = [
    {
        id:1,
        title: "5 Ways to Streamline Caregiver Scheduling",
        image: blog,
        date: "June 20, 2025",
        excerpt: "Discover how to reduce no-shows, improve coverage, and boost staff morale using flexible scheduling strategies.",
        direction:'left'
    },
    {
        id:2,
        title: "Compliance in Home Care: A Practical Guide",
        image: blog,
        date: "May 14, 2025",
        excerpt: "Navigate audits and stay ahead of regulations with smart software tools built for home care compliance.",
        direction:'bottom'
    },
    {
        id:3,
        title: "Why Empathy Should Drive CareTech Design",
        image: blog,
        date: "April 9, 2025",
        excerpt: "Explore the balance between automation and the human side of care delivery in technology platforms.",
        direction:'right'
    },
];

const BlogPreview = () => {
    return (
        <section className="bg-gray-100 py-16 px-6 overflow-hidden" id='blogs'>
            <div className="max-w-6xl mx-auto">
                <ScrollInView direction="bottom" delay={0.1}>
                    <div className="text-center mb-10">
                        <p className="text-sm uppercase tracking-wider text-blue-600 font-semibold mb-2">
                            Latest from our blog
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Insights, Updates & Industry Trends
                        </h2>
                    </div>
                </ScrollInView>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {blogPosts.map((post, i) => (
                        <ScrollInView key={i} direction={post.direction} delay={0.1 + i * 0.1}>
                            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition flex flex-col h-full">
                                <img src={post.image} alt={post.title} className="h-48 w-full object-cover"/>
                                <div className="p-6">
                                    <p className="text-sm text-gray-500">{post.date}</p>
                                    <h3 className="text-xl font-semibold text-gray-900 mt-2 mb-3">
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
                                    <Link to={`blogs/${post.id}`} className="text-blue-600 font-medium hover:underline  mt-auto">
                                        Read More →
                                    </Link>
                                </div>
                            </div>
                        </ScrollInView>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogPreview;
