// Simple in-memory classroom store
const classrooms = [];

// Utility: render classroom table
function renderClassroomTable() {
  const tbody = document.getElementById('classroom-table-body');
  const noMsg = document.getElementById('no-classrooms-message');

  tbody.innerHTML = '';

  if (classrooms.length === 0) {
    noMsg.style.display = 'block';
    return;
  }

  noMsg.style.display = 'none';

  // Sort for display: lower floor first, then by roomId
  const sorted = [...classrooms].sort((a, b) => {
    if (a.floorNo !== b.floorNo) return a.floorNo - b.floorNo;
    return a.roomId.localeCompare(b.roomId);
  });

  for (const room of sorted) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${room.roomId}</td>
      <td>${room.capacity}</td>
      <td>${room.floorNo}</td>
      <td>${room.nearWashroom ? 'Yes' : 'No'}</td>
    `;
    tbody.appendChild(tr);
  }
}

// Greedy allocation algorithm
// Goal:
//  - Use minimum number of classrooms
//  - Prefer lower floors
// Strategy:
// 1. Sort by floorNo ascending (lower floors first)
// 2. Within the same floor, use higher capacity rooms first
// 3. Take rooms in that order until total capacity covers totalStudents
function allocateExam(totalStudents) {
  if (classrooms.length === 0) {
    return { success: false, reason: 'no-rooms' };
  }

  const sorted = [...classrooms].sort((a, b) => {
    if (a.floorNo !== b.floorNo) return a.floorNo - b.floorNo;
    // within same floor, larger capacity first to minimize number of rooms
    return b.capacity - a.capacity;
  });

  let remaining = totalStudents;
  const selected = [];
  let totalCapacity = 0;

  for (const room of sorted) {
    if (remaining <= 0) break;
    selected.push(room);
    totalCapacity += room.capacity;
    remaining -= room.capacity;
  }

  if (remaining > 0) {
    return { success: false, reason: 'insufficient', totalCapacity };
  }

  return {
    success: true,
    rooms: selected,
    totalCapacity,
  };
}

// Render allocation output
function renderAllocationResult(result, totalStudents) {
  const panel = document.getElementById('allocation-output');

  if (!result.success) {
    if (result.reason === 'no-rooms') {
      panel.innerHTML = `
        <p class="summary">
          <span class="badge error">No classrooms</span>
          Please add classrooms before allocating.
        </p>
      `;
    } else if (result.reason === 'insufficient') {
      panel.innerHTML = `
        <p class="summary">
          <span class="badge error">Not enough seats available</span>
        </p>
        <p class="summary">
          Students: <strong>${totalStudents}</strong>,
          Maximum available seats: <strong>${result.totalCapacity}</strong>.
        </p>
      `;
    }
    return;
  }

  const usedRooms = result.rooms.length;
  const unusedSeats = result.totalCapacity - totalStudents;

  const listItems = result.rooms
    .map(
      (room) => `
      <li>
        <span>
          <strong>${room.roomId}</strong>
          &middot; Floor ${room.floorNo}
          ${room.nearWashroom ? '&middot; Near washroom' : ''}
        </span>
        <span>${room.capacity} seats</span>
      </li>`
    )
    .join('');

  panel.innerHTML = `
    <h3>Allocation Result</h3>
    <p class="summary">
      <span class="badge success">Allocated</span>
      Students: <strong>${totalStudents}</strong>,
      Rooms used: <strong>${usedRooms}</strong>,
      Total capacity: <strong>${result.totalCapacity}</strong>,
      Unused seats: <strong>${unusedSeats}</strong>.
    </p>
    <ul class="output-list">
      ${listItems}
    </ul>
  `;
}

// Event wiring
window.addEventListener('DOMContentLoaded', () => {
  const addForm = document.getElementById('add-classroom-form');
  const addMsg = document.getElementById('add-classroom-message');
  const clearBtn = document.getElementById('clear-classrooms');
  const allocateForm = document.getElementById('allocate-form');

  addForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addMsg.textContent = '';
    addMsg.classList.remove('error');

    const roomId = addForm.roomId.value.trim();
    const capacity = Number(addForm.capacity.value);
    const floorNo = Number(addForm.floorNo.value);
    const nearWashroom = addForm.nearWashroom.checked;

    if (!roomId) {
      addMsg.textContent = 'Room ID is required.';
      addMsg.classList.add('error');
      return;
    }
    if (!Number.isFinite(capacity) || capacity <= 0) {
      addMsg.textContent = 'Capacity must be a positive number.';
      addMsg.classList.add('error');
      return;
    }
    if (!Number.isFinite(floorNo) || floorNo < 0) {
      addMsg.textContent = 'Floor number must be 0 or higher.';
      addMsg.classList.add('error');
      return;
    }
    if (classrooms.some((r) => r.roomId.toLowerCase() === roomId.toLowerCase())) {
      addMsg.textContent = 'Room ID must be unique.';
      addMsg.classList.add('error');
      return;
    }

    classrooms.push({
      roomId,
      capacity,
      floorNo,
      nearWashroom,
    });

    renderClassroomTable();
    addForm.reset();

    addMsg.textContent = 'Classroom added.';
    setTimeout(() => {
      addMsg.textContent = '';
    }, 2000);
  });

  clearBtn.addEventListener('click', () => {
    classrooms.splice(0, classrooms.length);
    renderClassroomTable();
    const panel = document.getElementById('allocation-output');
    panel.innerHTML = `<p class="muted">Enter total students and click Allocate to see results.</p>`;
  });

  allocateForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const totalStudents = Number(allocateForm.totalStudents.value);
    if (!Number.isFinite(totalStudents) || totalStudents <= 0) {
      renderAllocationResult(
        { success: false, reason: 'insufficient', totalCapacity: 0 },
        0
      );
      return;
    }

    const result = allocateExam(totalStudents);
    renderAllocationResult(result, totalStudents);
  });

  // Initial render
  renderClassroomTable();
});

