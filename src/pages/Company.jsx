import React from 'react'
import { OurCareerPortal, OurCompanyBanner, OurEvolution, OurFuture, OurHistory, OurLeaders, OurMission } from '../components/CompanyDetails'

const Company = () => {
    return (
        <div >
            <OurCompanyBanner />
            <OurMission />
            <OurHistory />
            <OurEvolution />
            <OurFuture />
            <OurLeaders />
            <OurCareerPortal />
        </div>
    )
}

export default Company
