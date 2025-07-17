import React from 'react';
import appImage from '../assets/admin-app.jpg';
import ScrollInView from './ScrollView';

export const AdminAppComp = () => {
  return (
    <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

        {/* Left: Text Content */}
        <div>
          <ScrollInView direction="top" delay={0.1}>
            <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
              Seamless Care Coordination From a Single Login
            </h5>
          </ScrollInView>

          <ScrollInView direction="top" delay={0.2}>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Streamline Your Care Management
            </h2>
          </ScrollInView>

          <ScrollInView direction="top" delay={0.3}>
            <p className="text-gray-600 mb-8">
              The ClockInCare Admin App ensures that every moment of care is accurately recorded and effortlessly managed,
              allowing caregivers to focus more on what truly matters – providing exceptional care to those who depend on them.
            </p>
          </ScrollInView>

          <ScrollInView direction="left" delay={0.1}>
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Improved Operations</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Streamline processes and remove roadblocks in care coordination from your mobile device.</li>
                <li>Easily manage tasks and care coordination within one login.</li>
                <li>
                  Remotely view and edit clients and caregiver profiles and provide documentation such as basic demographics,
                  responsible parties, and the adding and editing of visits.
                </li>
                <li>
                  Open visit notifications allow care coordinators to quickly alert caregivers of available shifts and fill them
                  with just one click, saving time and resources.
                </li>
                <li>Schedule on the go with our easy-to-use interface.</li>
              </ul>
            </div>
          </ScrollInView>

          <ScrollInView direction="left" delay={0.2}>
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Role Management</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>One login, multiple configurations.</li>
                <li>
                  Customized and tailored push notifications for individual role needs, ensuring that admins only receive the
                  information that is necessary to their specific role and duties within your agency.
                </li>
                <li>
                  Individual admins can customize a tailored dashboard for position relevant information, such as schedules,
                  coordinators, and their individual clients.
                </li>
                <li>
                  Easily access multiple profiles within one app using your ClockInCare login credentials.
                </li>
              </ul>
            </div>
          </ScrollInView>

          <ScrollInView direction="left" delay={0.3}>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Improve Caregiver Retention</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>
                  ClockInCare’s Admin App places a high priority on communication and feedback giving your admins a constant pulse on their
                  caregivers’ job satisfaction.
                </li>
                <li>
                  Features such as real-time Caregiver Satisfaction Survey results provide valuable insights into their experience.
                </li>
                <li>
                  Streamline processes and tools give your caregivers and coordinators the chance to focus more on what they love.
                </li>
                <li>
                  HIPAA-compliant chat feature allows for quick communication with the office while remaining compliant.
                </li>
              </ul>
            </div>
          </ScrollInView>
        </div>

        {/* Right: Image */}
        <ScrollInView direction="right" delay={0.2}>
          <div className="w-full flex justify-center lg:justify-end">
            <img
              src={appImage}
              alt="Admin App Mobile Interface"
              className="w-[80%] h-auto max-w-full rounded-xl shadow-2xl"
            />
          </div>
        </ScrollInView>
      </div>
    </section>
  );
};
