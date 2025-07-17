import React from 'react';
import ScrollInView from './ScrollView';

const TechSupportComp = () => {
    return (
        <ScrollInView direction="top" delay={0.1}>
            <div className="max-w-7xl mx-auto p-10 text-sm text-gray-800 overflow-hidden">
                <h2 className="text-2xl font-semibold mb-4">Technical Support</h2>

                <h3 className="text-lg font-semibold mb-2">Support Policy</h3>
                <p className="mb-4 text-[16px] text-gray-700">
                    End users are encouraged to consult the available reference manuals before submitting a support request,
                    as many common questions are addressed within these resources.
                </p>
            </div>
        </ScrollInView>
    );
};

export default TechSupportComp;
