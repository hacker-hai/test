// Using fetch API
fetch('https://easyskill.in:8000/book', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    "fullName": "Easy Skill",
    "email": "easyskill@gmail.com",
    "time": "5-6",
    "whatsAppNumber": "9876444333",
    "branch": "vesu"
  })
})
.then(response => {
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  return response.json();
})
.then(data => {
  console.log('Success:', data);
})
.catch(error => {
  console.error('Error:', error);
});