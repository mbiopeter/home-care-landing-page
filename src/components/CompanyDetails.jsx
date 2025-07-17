import ScrollInView from './ScrollView';
import bannerBg from '../assets/companyBanner.jpg';
import ceoImg from '../assets/ceo.jpg';
import leader1 from '../assets/leader1.jpg';
import leader2 from '../assets/leader2.jpg';
import leader3 from '../assets/leader3.jpg';
import historyImg from '../assets/history.jpg';
import futureImg from '../assets/future.jpg';
import evolutionImg from '../assets/evolution.jpg';
import missionImg from '../assets/mission.jpg';
import careers from '../assets/careers.jpg';

export const OurCompanyBanner = () => (
    <section className="relative bg-cover bg-center text-white pt-28 pb-32 overflow-hidden" style={{ backgroundImage: `url(${bannerBg})` }}>
        <div className="absolute inset-0 bg-black/60 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto text-center pt-20">
            <ScrollInView direction="top" delay={0.1}>
                <h1 className="text-5xl font-bold mb-4">Discover Our Journey</h1>
                <p className="text-lg max-w-2xl mx-auto">
                From our first idea to an industry leading platform, our story is about innovation, care, and commitment.
                </p>
            </ScrollInView>
        </div>
    </section>
);

export const OurMission = () => (
    <section className="py-20 bg-gray-50 px-6 overflow-hidden" id='mission'>
        <div className="max-w-7xl mx-auto flex flex-col-reverse md:grid md:grid-cols-2 gap-12 items-center">
            <ScrollInView direction="left" delay={0.1}>
                <img src={missionImg} alt="Our Mission" className="rounded-xl shadow-md" />
            </ScrollInView>
            <ScrollInView direction="right" delay={0.2}>
                <article>
                    <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                    <p className="text-lg text-gray-700 mb-4">
                        We are committed to transforming homecare by delivering tools that empower caregivers, simplify compliance, and improve lives.
                    </p>
                    <p className="text-gray-600">
                        Every feature we build is designed to enhance efficiency and build trust between agencies, caregivers, and families.
                    </p>
                </article>
            </ScrollInView>
        </div>
    </section>
);

export const OurHistory = () => (
    <section className="py-20 px-6 overflow-hidden" id='history'>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <ScrollInView direction="left" delay={0.2}>
                <article>
                    <h2 className="text-3xl font-bold mb-4">Our History</h2>
                    <p className="text-lg text-gray-700 mb-4">
                        Founded in 2019, ClockInCare started with a small team and a big vision to improve the daily lives of homecare providers.
                    </p>
                    <p className="text-gray-600">
                        Through continuous feedback and innovation, we’ve grown to serve agencies across the country.
                    </p>
                </article>
            </ScrollInView>
            <ScrollInView direction="right" delay={0.3}>
                <img src={historyImg} alt="Company History" className="rounded-xl shadow-lg" />
            </ScrollInView>
        </div>
    </section>
);

export const OurEvolution = () => (
    <section className="py-20 bg-gray-100 px-6 overflow-hidden" id='evolution'>
        <div className="max-w-6xl mx-auto flex flex-col-reverse md:grid md:grid-cols-2 gap-12 items-center">
            <ScrollInView direction="left" delay={0.2}>
                <img src={evolutionImg} alt="Platform Evolution" className="rounded-xl shadow-lg" />
            </ScrollInView>
            <ScrollInView direction="right" delay={0.3}>
                <article>
                    <h2 className="text-3xl font-bold mb-4">Our Evolution</h2>
                    <p className="text-lg text-gray-700 mb-4">
                        From a scheduling app to a full-featured care management platform, our product has evolved to meet the needs of modern homecare.
                    </p>
                    <p className="text-gray-600">
                        We continuously improve through real-time feedback, agile development, and a team that listens.
                    </p>
                </article>
            </ScrollInView>
        </div>
    </section>
);

export const OurFuture = () => (
    <section className="py-20 px-6 overflow-hidden" id='future'>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <ScrollInView direction="left" delay={0.2}>
                <article>
                    <h2 className="text-3xl font-bold mb-4">Our Future</h2>
                    <p className="text-lg text-gray-700 mb-4">
                        Looking ahead, we’re focused on AI-driven care intelligence, deeper family integration, and global expansion.
                    </p>
                    <p className="text-gray-600">
                        Our roadmap is built with vision and our mission remains the same: to elevate care, every day.
                    </p>
                </article>
            </ScrollInView>
            <ScrollInView direction="right" delay={0.3}>
                <img src={futureImg} alt="Company Future" className="rounded-xl shadow-lg" />
            </ScrollInView>
        </div>
    </section>
);

export const OurLeaders = () => {
    const leaders = [
        { name: 'Sophia Blake', role: 'Founder & CEO', image: ceoImg },
        { name: 'Michael Lane', role: 'CTO', image: leader1 },
        { name: 'Carla Ruiz', role: 'COO', image: leader2 },
        { name: 'Daniel Cho', role: 'VP of Partnerships', image: leader3 }
    ];

    return (
        <section className="py-20 bg-gray-50 px-6 overflow-hidden" id='leaders'>
            <div className="max-w-7xl mx-auto text-center">
                <ScrollInView direction="top" delay={0.1}>
                    <h2 className="text-3xl font-bold mb-10">Our Leaders</h2>
                </ScrollInView>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {leaders.map((leader, index) => (
                        <ScrollInView direction="bottom" delay={0.2 + index * 0.2} key={leader.name}>
                        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
                            <img
                            src={leader.image}
                            alt={`${leader.name} - ${leader.role}`}
                            className="w-28 h-28 mx-auto rounded-full mb-4 object-cover"
                            />
                            <h4 className="text-lg font-semibold text-gray-800">{leader.name}</h4>
                            <p className="text-sm text-gray-600">{leader.role}</p>
                        </div>
                        </ScrollInView>
                    ))}
                </div>
            </div>
        </section>
    );
};

export const OurCareerPortal = () => (
    <section className="py-20 px-6 overflow-hidden" id='portal'>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <ScrollInView direction="left" delay={0.1}>
                <article>
                    <h2 className="text-3xl font-bold mb-4">Our Career Portal</h2>
                    <p className="text-lg text-gray-700 mb-4">
                        Join a fast growing, purpose driven team in engineering, support, design, or care strategy, we’re hiring!
                    </p>
                    <p className="text-gray-600 mb-6">
                        Explore open roles, experience our culture, and be part of something meaningful.
                    </p>
                    <a
                        href="https://www.clockincare.com/apply-online"
                        target='_blank'
                        className="inline-block bg-blue-600 text-white px-6 py-3 font-semibold rounded hover:bg-blue-700 transition">
                        View Open Positions
                    </a>
                </article>
            </ScrollInView>
            <ScrollInView direction="right" delay={0.2}>
                <img
                src={careers}
                alt="Team working in an office"
                className="rounded-xl shadow-lg"/>
            </ScrollInView>
        </div>
    </section>
);
