document.addEventListener('DOMContentLoaded', () => {
    const attendanceForm = document.getElementById('attendanceForm');
    const studentNameInput = document.getElementById('studentName');
    const attendanceDateInput = document.getElementById('attendanceDate');
    const attendanceTableBody = document.querySelector('#attendanceTable tbody');
  
    attendanceForm.addEventListener('submit', (event) => {
      event.preventDefault();
  
      // Get the input values
      const studentName = studentNameInput.value;
      const attendanceDate = attendanceDateInput.value;
  
      if (!studentName || !attendanceDate) return;
  
      // Create a new row for the attendance table
      const row = document.createElement('tr');
  
      // Add student name cell
      const nameCell = document.createElement('td');
      nameCell.textContent = studentName;
      row.appendChild(nameCell);
  
      // Add date cell
      const dateCell = document.createElement('td');
      dateCell.textContent = attendanceDate;
      row.appendChild(dateCell);
  
      // Add status cell
      const statusCell = document.createElement('td');
      statusCell.textContent = "Present";
      row.appendChild(statusCell);
  
      // Append the new row to the table
      attendanceTableBody.appendChild(row);
  
      // Clear input fields
      studentNameInput.value = '';
      attendanceDateInput.value = '';
    });
  });
  