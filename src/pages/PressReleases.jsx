import React from 'react'
import bannerBg from '../assets/adminappbanner.jpg';
import PressReleasesComp from '../components/PressReleasesComp';
import { FeaturesBanner } from '../components/AdminAppBanner';


const PressReleases = () => {
    return (
        <div >
            <FeaturesBanner
                bannerBg={bannerBg}
                heading="News & Press Releases"
                description="Stay up to date with the latest announcements, product updates, and industry insights from ClockInCare, your partner in modern home care technology."/>
            <PressReleasesComp />
        </div>
    )
}

export default PressReleases
