import React from 'react';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import { Link } from 'react-router-dom';
import ScrollInView from './ScrollView';

const LicensingComp = () => {
    return (
        <ScrollInView direction="top" delay={0.1}>
            <div className="max-w-7xl mx-auto p-10 text-sm text-gray-700 overflow-hidden">
                <h2 className="text-2xl font-semibold mb-6">Licensing Support Center</h2>

                <p className="mb-4 text-[16px] text-gray-700">
                    This page offers a one-stop destination whether you’re seeking guidance on system
                    requirements, troubleshooting assistance, or step-by-step installation instructions.
                </p>

                <p className="mb-4 text-[16px] text-gray-700">
                    If you require further assistance after reviewing the provided documentation, feel free
                    to contact a support agent or submit a ticket.
                </p>

                <p className="mb-2 font-medium text-black">
                    When experiencing a licensing issue, the first step is to review the{' '}
                    diagnostic log file. This file will help you identify the specific error code associated with the problem.
                </p>

                <div className="flex items-center mb-6">
                    <HelpOutlineIcon className="text-lg text-black mt-1 mr-2" />
                    <span className="font-semibold pt-[3px] text-black">
                        How to access the diagnostic LOG file
                    </span>
                </div>

                <p className="mb-4 text-[16px] text-gray-700">
                    Most common issues are documented below. Please read all provided documentation
                    carefully to resolve your issue as quickly as possible. In many cases, finding the
                    solution yourself is more efficient than waiting for the next available support agent.
                </p>

                <p className="mb-6 text-[16px] text-gray-700">
                    If you still need assistance, feel free to choose one of the support options here:
                </p>
            </div>
        </ScrollInView>
    );
};

export default LicensingComp;
