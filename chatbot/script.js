// Navigation Functions
function startChat() {
  window.location.href = "chatbot.html";
}

function bookAppointment() {
  window.location.href = "appointment.html";
}

// Emergency Help Popup
function emergencyHelp() {
  alert("Nearest Hospital: City HealthCare Hospital, 2km away.");
}

// Dark Mode Toggle
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
}

// ChatBot Message Handling
function sendMessage() {
  const input = document.getElementById('user-input').value.trim();
  const chatBox = document.getElementById('chat-box');

  if (input === "") return;

  const userMsg = document.createElement('p');
  userMsg.textContent = "You: " + input;
  chatBox.appendChild(userMsg);

  let botResponse = "I'm not sure about that. Please consult a doctor.";

  // Simple keyword matching
  if (input.includes('fever')) {
    botResponse = "You might be having a viral infection.";
  } else if (input.includes('cold')) {
    botResponse = "It could be a common cold. Rest and stay hydrated.";
  } else if (input.includes('headache')) {
    botResponse = "You might be experiencing a migraine or stress.";
  }

  const botMsg = document.createElement('p');
  botMsg.textContent = "Bot: " + botResponse;
  chatBox.appendChild(botMsg);

  document.getElementById('user-input').value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Appointment Form Submission
function submitAppointment() {
  const name = document.getElementById('name').value.trim();
  const age = document.getElementById('age').value.trim();
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const mobile = document.getElementById('mobile').value.trim();

  if (!name || !age || !date || !time || !mobile) {
    alert("Please fill all fields correctly.");
    return false;
  }

  document.getElementById('appointment-form').style.display = 'none';
  document.getElementById('confirmation').style.display = 'block';

  // Store appointment data in localStorage (Bonus)
  const appointment = { name, age, date, time, mobile };
  localStorage.setItem('appointment', JSON.stringify(appointment));

  return false; // Prevent form reload
}
