import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import featuredImage from '../assets/blog.jpg';
import ScrollInView from './ScrollView';

const dummyBlogs = [
    {
        id: 1,
        title: "Protecting Your Financial and Health Care Choices Through a POA",
        category: "Life Planning",
        date: "July 10, 2025",
        image: featuredImage,
        content: `Establishing a Power of Attorney (POA) is one of the most critical steps in ensuring your wishes are honored should you become unable to manage your financial or medical affairs. This legal document authorizes a trusted person—known as your agent—to act on your behalf in specific or broad capacities. Whether it’s paying bills, managing property, or making health care decisions, a POA helps prevent confusion and delays during times of crisis.

        It’s essential to carefully choose your agent and clearly outline the scope of authority they have. Different states have varying rules regarding POAs, so it's also advisable to consult an attorney familiar with elder law. Setting this up early allows you to plan proactively, maintain peace of mind, and avoid unnecessary burdens on loved ones later on.`
    },
    {
        id: 2,
        title: "Understanding Medicaid and Long-Term Care",
        category: "Health",
        date: "June 25, 2025",
        image: featuredImage,
        content: `Medicaid is a vital safety net for individuals who require long-term care services but cannot afford them privately. Unlike Medicare, which typically does not cover extended stays in nursing homes or ongoing in-home care, Medicaid steps in to cover those costs for eligible individuals. Understanding the eligibility criteria, which often involve income and asset limits, is crucial for planning ahead.

        Many families are surprised to learn that qualifying for Medicaid may require "spending down" assets or utilizing legal strategies such as irrevocable trusts to protect the family home. Engaging with an elder law attorney early in the process can help you safeguard your estate while ensuring your loved one receives the care they need.`
    },
    {
        id: 3,
        title: "The Emotional Benefits of Pet Companionship for Seniors",
        category: "Wellness",
        date: "June 15, 2025",
        image: featuredImage,
        content: `Pets offer more than just companionship—they provide emotional comfort, routine, and a sense of purpose for older adults. Studies have shown that seniors who live with pets often experience lower levels of stress, reduced blood pressure, and fewer symptoms of depression and anxiety. The simple act of petting a dog or hearing a cat purr can trigger relaxation responses in the body.

        For seniors living alone, pets can also be a critical factor in reducing loneliness. Beyond the emotional support, taking care of an animal can encourage physical activity and foster social interactions during walks or vet visits. Choosing the right pet based on lifestyle and mobility is key to forming a lasting, beneficial relationship.`
    },
    {
        id: 4,
        title: "Why Advance Directives Matter More Than Ever",
        category: "Legal",
        date: "May 28, 2025",
        image: featuredImage,
        content: `Advance directives are legal documents that communicate your health care preferences when you’re unable to speak for yourself. These include living wills, which outline the types of life-sustaining treatments you would or wouldn’t want, and health care proxies, which designate someone to make decisions on your behalf. They provide clarity and peace of mind during emotionally charged medical situations.

        Without these directives, families are often left guessing or may face disagreements about care decisions. Having them in place ensures that your medical care aligns with your values and spares loved ones from making difficult choices without guidance. Every adult, regardless of age, should consider creating these essential documents.`
    },
    {
        id: 5,
        title: "Simplifying Daily Tasks With Assistive Technology",
        category: "Technology",
        date: "May 10, 2025",
        image: featuredImage,
        content: `Assistive technology has transformed the way older adults manage their daily routines and maintain independence. From voice-activated assistants that control lights and thermostats to medication reminder apps and wearable fall detectors, technology empowers seniors to live more safely and confidently in their own homes.

        These tools aren’t just for the tech-savvy. Many are designed with simple interfaces and accessibility in mind. Families and caregivers also benefit from remote monitoring features that provide peace of mind and help respond quickly to emergencies. Investing in the right technology can significantly improve quality of life and reduce caregiver stress.`
    },
    {
        id: 6,
        title: "Estate Planning 101: What Every Family Should Know",
        category: "Legal",
        date: "April 30, 2025",
        image: featuredImage,
        content: `Estate planning isn’t just for the wealthy it’s an essential process for every family to ensure that assets are protected, loved ones are cared for, and legal battles are avoided. A solid estate plan typically includes a will, power of attorney, health care directives, and potentially trusts to manage or distribute assets.

        The process also allows you to name guardians for minor children, plan for tax implications, and prevent the need for costly probate court proceedings. Start early and revisit your plan regularly to reflect life changes such as marriage, divorce, births, or major financial shifts. Consulting with a qualified estate planner is highly recommended.`
    },
    {
        id: 7,
        title: "Top Nutritional Tips for Aging Gracefully",
        category: "Wellness",
        date: "April 12, 2025",
        image: featuredImage,
        content: `Nutrition plays a vital role in healthy aging. As we get older, our metabolism slows down, and our bodies need fewer calories but more nutrients. Prioritizing foods rich in fiber, calcium, vitamin D, and lean protein can help maintain bone strength, improve digestion, and support immune function.

        Hydration is equally important, as older adults are more susceptible to dehydration. Limiting processed foods and sodium while embracing fresh vegetables, fruits, whole grains, and healthy fats can support cardiovascular health and cognitive function. Simple, intentional dietary choices can dramatically improve energy levels, mood, and quality of life.`
    },
    {
        id: 8,
        title: "How to Talk to Loved Ones About Care Needs",
        category: "Life Planning",
        date: "March 22, 2025",
        image: featuredImage,
        content: `Starting a conversation about care needs with aging parents or loved ones can feel awkward, but it's crucial to plan ahead. Rather than waiting for a crisis, initiate the dialogue during a calm moment, expressing concern and a desire to understand their wishes. Use open-ended questions and listen without judgment.

        It helps to approach the topic gradually and share your own observations or experiences. Be respectful, patient, and clear that your goal is to honor their preferences not to take control. Involving a neutral third party like a care coordinator can also ease tension and ensure the discussion remains productive.`
    },
    {
        id: 9,
        title: "The Benefits of Home Care Over Institutional Care",
        category: "Health",
        date: "March 1, 2025",
        image: featuredImage,
        content: `More families are opting for home care services rather than institutional facilities, and for good reason. Home care allows older adults to receive assistance in the comfort of familiar surroundings while maintaining their routines and independence. This model is often more flexible and personalized than facility-based care.

        Home caregivers can assist with medication management, hygiene, meals, and mobility while building personal relationships with clients. It also allows for greater family involvement, which has been shown to improve overall well-being. While institutional care is necessary in some cases, home care provides a dignified, compassionate alternative.`
    },
    {
        id: 10,
        title: "Caregiver Burnout: Warning Signs and Prevention",
        category: "Wellness",
        date: "February 15, 2025",
        image: featuredImage,
        content: `Caring for a loved one is deeply meaningful, but it can also take a significant toll on a caregiver’s mental and physical health. Burnout is a real risk, often characterized by fatigue, irritability, loss of motivation, and even depression. Recognizing these early signs is essential to prevent long-term harm.

        Preventing burnout starts with acknowledging the challenges and asking for help when needed. This may mean joining a support group, seeking respite care services, or simply carving out time for personal wellness. Remember, self-care isn’t selfish—it's necessary to continue providing quality care to others.`
    },
];
const categories = ["All", "Life Planning", "Health", "Wellness", "Legal", "Technology"];

const BlogDetailsComp = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [filteredBlogs, setFilteredBlogs] = useState(dummyBlogs);

    useEffect(() => {
        if (id) {
            const blog = dummyBlogs.find(b => b.id === parseInt(id));
            if (blog) {
                setSelectedCategory(blog.category);
                setFilteredBlogs([blog]);
            }
        } else {
            setFilteredBlogs(dummyBlogs);
        }
    }, [id]);

    const handleCategorySelect = (cat) => {
        setSelectedCategory(cat);
        if (cat === 'All') {
            setFilteredBlogs(dummyBlogs);
            navigate('/blogs');
        } else {
            const blogsByCat = dummyBlogs.filter(blog => blog.category === cat);
            setFilteredBlogs(blogsByCat);
            navigate('/blogs');
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen px-6 py-10">
            <div className="max-w-6xl mx-auto">

                {/* Filters */}
                <div className="flex flex-wrap gap-4 justify-center mb-12">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => handleCategorySelect(cat)}
                            className={`px-5 py-2 rounded-full text-sm font-medium transition 
                                ${selectedCategory === cat
                                    ? "bg-blue-600 text-white"
                                    : "bg-white border border-gray-300 text-gray-700 hover:bg-blue-50"}`}>
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Blog Posts */}
                <div className="space-y-20">
                    {filteredBlogs.map((blog, index) => (
                        <ScrollInView direction="bottom" delay={index * 0.1} key={blog.id}>
                            <article
                                onClick={() => navigate(`/blogs/${blog.id}`)}
                                className="bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer transition hover:shadow-md">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-[300px] object-cover"/>
                                <div className="p-8">
                                    <div className="text-sm text-gray-500 mb-2">
                                        {blog.date} • <span className="text-blue-600 font-medium">{blog.category}</span>
                                    </div>
                                    <h2 className="text-3xl font-bold text-gray-800 mb-3">
                                        {blog.title}
                                    </h2>
                                    <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
                                        {blog.content}
                                    </p>
                                </div>
                            </article>
                        </ScrollInView>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default BlogDetailsComp;
