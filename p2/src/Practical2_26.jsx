<title>Create a doctor list. When a user clicks Book Appointment, display “Appointment
confirmed with Dr. [Doctor Name]”.</title>

import React, { useState } from 'react';

const Practical2_26 = () => {
  const doctors = [
    { id: 1, name: 'Dr. Smith' },
    { id: 2, name: 'Dr. Mehta' },
    { id: 3, name: 'Dr. Khan' }
  ];

  // Step 2: State to store confirmed appointment
  const [confirmedDoctor, setConfirmedDoctor] = useState('');

  // Step 3: Handle booking
  const bookAppointment = (doctorName) => {
    setConfirmedDoctor(doctorName);
  };

  return (
    <div>
      <h2>Doctor List</h2>
      <ul>
        {doctors.map((doctor) => (
          <li key={doctor.id}>
            {doctor.name}{' '}
            <button onClick={() => bookAppointment(doctor.name)}>
              Book Appointment
            </button>
          </li>
        ))}
      </ul>

      {/* Step 5: Show confirmation message on user's dashboard */}
      {confirmedDoctor && (
        <div>
          <h3>Dashboard</h3>
          <p>Appointment confirmed with {confirmedDoctor}</p>
        </div>
      )}
    </div>
  );
};

export default Practical2_26;
