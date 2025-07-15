import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo';
import bannerBg from '../assets/adminappbanner.jpg';
import BlogDetailsComp from '../components/BlogDetailsPage';

const Blogs = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Explore Expert Insights and Home Care Best Practices' 
                description='Stay informed with articles, tips, and industry updates to help your agency grow, improve care quality, and stay ahead in home care innovation.' />
                <BlogDetailsComp/>
            <ScheduleDemo />
        </div>
    )
}

export default Blogs
