import React from 'react'
import ControlComp from '../components/ControlComp'
import { GainControlBanner } from '../components/GainControlBanner '
import ScheduleDemo from '../components/SheduleDemo'

const GainControl = () => {
    return (
        <div>
            <GainControlBanner />
            <ControlComp />
            <ScheduleDemo />
        </div>
    )
}

export default GainControl
