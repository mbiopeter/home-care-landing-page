import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { MedicationRemindersComp } from '../components/MedicationRemindersComp'
import bannerBg from '../assets/adminappbanner.jpg';

const Medical = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Never Miss a Dose with Smart Medication Reminders' 
                description='Help caregivers and clients stay on track with easy to use medication reminders improving safety, adherence, and peace of mind in home care.' 
            />
            <MedicationRemindersComp />
            <ScheduleDemo />
        </div>
    )
}

export default Medical
