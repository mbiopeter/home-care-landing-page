import React from 'react'
import { OurCompanyBanner, OurEvolution, OurFuture, OurHistory, OurLeaders, OurMission } from '../components/CompanyDetails'

const Company = () => {
    return (
        <div >
            <OurCompanyBanner />
            <OurMission />
            <OurHistory />
            <OurEvolution />
            <OurFuture />
            <OurLeaders />
        </div>
    )
}

export default Company
